import crypto from 'crypto';
import { env } from '../config/env';
import { ILead, normalizeIndianPhone } from '../models/Lead';
import { IMetaIntegration } from '../models/MetaIntegration';
import { WebhookLog } from '../models/WebhookLog';
import { decryptSecret } from './cryptoService';

function sha256(value: string): string {
  return crypto.createHash('sha256').update(value.trim().toLowerCase()).digest('hex');
}

export async function sendMetaCapiLeadEvent(
  lead: ILead,
  eventName: 'Lead' | 'QualifiedLead' | 'Purchase',
  integration: IMetaIntegration | null
): Promise<{ ok: boolean; status: number; detail: string }> {
  if (!integration || !integration.capiEnabled || !integration.pixelId) {
    return {
      ok: false,
      status: 400,
      detail: 'Meta Conversions API (CAPI) or Pixel ID is not enabled in settings.',
    };
  }

  const accessToken = integration.encryptedPageAccessToken
    ? decryptSecret(integration.encryptedPageAccessToken)
    : '';
  if (!accessToken) {
    return { ok: false, status: 400, detail: 'Missing encrypted Meta access token.' };
  }

  const phoneDigits = normalizeIndianPhone(lead.phone);
  const userData: Record<string, unknown> = {};
  if (lead.meta?.leadgenId) userData.lead_id = Number(lead.meta.leadgenId) || lead.meta.leadgenId;
  if (lead.email) userData.em = [sha256(lead.email)];
  if (phoneDigits) userData.ph = [sha256(`91${phoneDigits}`)];

  const payload = {
    data: [
      {
        event_name: eventName,
        event_time: Math.floor(Date.now() / 1000),
        action_source: 'system_generated',
        user_data: userData,
        custom_data: {
          event_source: 'crm',
          lead_event_source: 'Malayali.exe CRM',
          currency: 'INR',
          value: lead.dealValueInr && lead.dealValueInr > 0 ? lead.dealValueInr : 999,
          service_interest: lead.serviceInterest || 'Website Development',
          district: lead.district || 'Kerala',
        },
      },
    ],
  };

  const url = `https://graph.facebook.com/${env.metaGraphVersion}/${encodeURIComponent(
    integration.pixelId
  )}/events?access_token=${encodeURIComponent(accessToken)}`;

  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const body = (await res.json()) as { events_received?: number; error?: { message: string } };
    const ok = res.ok && !body.error;
    const detail = ok
      ? `Dispatched ${eventName} to Pixel ${integration.pixelId}`
      : body.error?.message || `HTTP ${res.status}`;

    lead.meta = lead.meta || {};
    lead.meta.capiEventsSent = lead.meta.capiEventsSent || [];
    lead.meta.capiEventsSent.push({
      eventName,
      sentAt: new Date(),
      status: ok ? 'sent' : 'failed',
      responseCode: res.status,
    });
    await lead.save();

    await WebhookLog.create({
      provider: 'meta',
      eventType: 'capi_dispatch',
      status: ok ? 'success' : 'failed',
      signatureVerified: true,
      leadgenId: lead.meta.leadgenId,
      httpStatus: res.status,
      summary: detail,
      rawPayload: body,
      createdLeadId: lead._id,
    });

    return { ok, status: res.status, detail };
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Network error';
    return { ok: false, status: 500, detail: message };
  }
}
