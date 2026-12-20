import { Request, Response } from 'express';
import { env } from '../config/env';
import { Lead, normalizeIndianPhone } from '../models/Lead';
import { IMetaFormConfig, MetaIntegration } from '../models/MetaIntegration';
import { WebhookLog } from '../models/WebhookLog';
import { RawBodyRequest } from '../middlewares/metaSignatureMiddleware';
import { decryptSecret, encryptSecret, maskSecret } from '../services/cryptoService';
import {
  fetchFormLeadsBackfill,
  fetchMetaLeadDetails,
  fetchPageLeadForms,
  mapMetaFieldDataToLead,
  MetaGraphLeadPayload,
} from '../services/metaGraphService';
import { notifyNewLead } from '../services/notificationService';
import { sendMetaCapiLeadEvent } from '../services/metaCapiService';
import { formatIST } from '../utils/istTime';

export async function verifyMetaWebhook(req: Request, res: Response): Promise<void> {
  const mode = req.query['hub.mode'] as string | undefined;
  const token = req.query['hub.verify_token'] as string | undefined;
  const challenge = req.query['hub.challenge'] as string | undefined;

  const integration = await MetaIntegration.findOne();
  const validToken = integration?.verifyToken || env.metaVerifyToken;

  if (mode === 'subscribe' && token === validToken && challenge) {
    res.status(200).send(challenge);
    return;
  }

  res.status(403).json({ success: false, message: 'Meta webhook verification failed.' });
}

async function upsertLeadFromMetaPayload(
  payload: MetaGraphLeadPayload,
  formConfig?: IMetaFormConfig,
  signatureVerified = false,
  eventType: 'leadgen_webhook' | 'manual_backfill' | 'test_simulation' = 'leadgen_webhook'
): Promise<{ created: boolean; leadId?: string }> {
  const existingMeta = await Lead.findOne({ 'meta.leadgenId': payload.id });
  if (existingMeta) {
    return { created: false, leadId: existingMeta._id.toString() };
  }

  const parsed = mapMetaFieldDataToLead(
    payload.field_data || [],
    formConfig,
    payload.platform || 'ig'
  );

  const normalizedPhone = normalizeIndianPhone(parsed.phone);
  const existingPhone =
    normalizedPhone && normalizedPhone.length >= 8
      ? await Lead.findOne({ normalizedPhone }).sort({ createdAt: -1 })
      : null;

  const submittedAt = payload.created_time ? new Date(payload.created_time) : new Date();

  const lead = await Lead.create({
    name: parsed.name,
    phone: parsed.phone,
    normalizedPhone,
    email: parsed.email,
    businessName: parsed.businessName,
    district: parsed.district,
    serviceInterest: parsed.serviceInterest,
    estimatedBudget: parsed.estimatedBudget,
    message: parsed.message,
    source: parsed.source,
    priority: 'hot',
    isDuplicate: Boolean(existingPhone),
    duplicateOf: existingPhone?._id,
    submittedAt,
    ingestedAt: new Date(),
    tags: [
      'Meta Lead Form',
      parsed.source === 'meta_ig' ? 'Instagram Ad' : 'Facebook Ad',
      parsed.district || 'Kerala',
    ],
    meta: {
      leadgenId: payload.id,
      formId: payload.form_id || formConfig?.formId,
      formName: formConfig?.formName || 'Meta Instant Form',
      adId: payload.ad_id,
      adName: payload.ad_name,
      adsetId: payload.adset_id,
      adsetName: payload.adset_name,
      campaignId: payload.campaign_id,
      campaignName: payload.campaign_name,
      platform: payload.platform || 'ig',
      isTest: eventType === 'test_simulation',
      rawFieldData: payload.field_data || [],
    },
  });

  await WebhookLog.create({
    provider: eventType === 'test_simulation' ? 'internal' : 'meta',
    eventType,
    status: 'success',
    signatureVerified,
    leadgenId: payload.id,
    formId: payload.form_id || formConfig?.formId,
    httpStatus: 200,
    summary: `Lead "${lead.name}" (${lead.phone}) captured from ${lead.meta?.formName}`,
    rawPayload: payload,
    createdLeadId: lead._id,
  });

  void notifyNewLead(lead);

  return { created: true, leadId: lead._id.toString() };
}

export async function receiveMetaWebhook(req: RawBodyRequest, res: Response): Promise<void> {
  const body = req.body as {
    object?: string;
    entry?: Array<{
      id?: string;
      changes?: Array<{
        field?: string;
        value?: {
          leadgen_id?: string;
          form_id?: string;
          page_id?: string;
          ad_id?: string;
          adgroup_id?: string;
          created_time?: number;
        };
      }>;
    }>;
  };

  if (body?.object !== 'page' || !Array.isArray(body.entry)) {
    res.status(200).send('EVENT_IGNORED');
    return;
  }

  let integration = await MetaIntegration.findOne();
  if (!integration) {
    integration = await MetaIntegration.create({ verifyToken: env.metaVerifyToken });
  }

  const pageAccessToken = integration.encryptedPageAccessToken
    ? decryptSecret(integration.encryptedPageAccessToken)
    : '';

  for (const entry of body.entry) {
    for (const change of entry.changes || []) {
      if (change.field !== 'leadgen' || !change.value?.leadgen_id) continue;

      const leadgenId = change.value.leadgen_id;
      const formId = change.value.form_id || '';
      const formConfig = integration.subscribedForms.find((f) => f.formId === formId);

      if (formConfig && !formConfig.enabled) {
        await WebhookLog.create({
          provider: 'meta',
          eventType: 'leadgen_webhook',
          status: 'ignored',
          signatureVerified: Boolean(req.metaSignatureVerified),
          leadgenId,
          formId,
          httpStatus: 200,
          summary: `Form ${formConfig.formName} is disabled in Admin.`,
          rawPayload: change.value,
        });
        continue;
      }

      if (!pageAccessToken) {
        await WebhookLog.create({
          provider: 'meta',
          eventType: 'leadgen_webhook',
          status: 'failed',
          signatureVerified: Boolean(req.metaSignatureVerified),
          leadgenId,
          formId,
          httpStatus: 200,
          summary: 'Webhook received, but Page Access Token is missing in Meta Settings.',
          rawPayload: change.value,
        });
        integration.status = 'error';
        integration.lastError = 'Missing Page Access Token to hydrate leadgen_id';
        continue;
      }

      try {
        const graphLead = await fetchMetaLeadDetails(leadgenId, pageAccessToken);
        const result = await upsertLeadFromMetaPayload(
          graphLead,
          formConfig,
          Boolean(req.metaSignatureVerified),
          'leadgen_webhook'
        );

        if (result.created && formConfig) {
          formConfig.totalLeadsSynced += 1;
          formConfig.lastSyncedAt = new Date();
        }
        integration.status = 'connected';
        integration.lastError = undefined;
      } catch (err) {
        const errMsg = err instanceof Error ? err.message : 'Graph API fetch failed';
        await WebhookLog.create({
          provider: 'meta',
          eventType: 'leadgen_webhook',
          status: 'failed',
          signatureVerified: Boolean(req.metaSignatureVerified),
          leadgenId,
          formId,
          httpStatus: 500,
          summary: `Graph hydration failed: ${errMsg}`,
          rawPayload: change.value,
        });
        integration.status = 'error';
        integration.lastError = errMsg;
      }
    }
  }

  integration.lastWebhookAt = new Date();
  await integration.save();

  res.status(200).send('EVENT_RECEIVED');
}

export async function getMetaConfig(_req: Request, res: Response): Promise<void> {
  let integration = await MetaIntegration.findOne();
  if (!integration) {
    integration = await MetaIntegration.create({
      verifyToken: env.metaVerifyToken,
      subscribedForms: [
        {
          formId: 'demo_999_kerala_form',
          formName: 'Malayali.exe ₹999 Website Lead Form',
          enabled: true,
          defaultService: 'QuickLaunch.exe (₹999 Starter)',
          fieldMappings: [
            { metaFieldName: 'full_name', crmField: 'name' },
            { metaFieldName: 'phone_number', crmField: 'phone' },
            { metaFieldName: 'city', crmField: 'district' },
          ],
          totalLeadsSynced: 0,
        },
      ],
    });
  }

  const decryptedToken = integration.encryptedPageAccessToken
    ? decryptSecret(integration.encryptedPageAccessToken)
    : '';
  const decryptedSecret = integration.encryptedAppSecret
    ? decryptSecret(integration.encryptedAppSecret)
    : '';

  const logs = await WebhookLog.find().sort({ receivedAt: -1 }).limit(30).lean();

  res.json({
    success: true,
    config: {
      label: integration.label,
      pageId: integration.pageId,
      pageName: integration.pageName,
      appId: integration.appId,
      verifyToken: integration.verifyToken,
      pixelId: integration.pixelId,
      capiEnabled: integration.capiEnabled,
      autoNotifyTelegram: integration.autoNotifyTelegram,
      status: integration.status,
      lastWebhookAt: integration.lastWebhookAt,
      lastWebhookAtIst: formatIST(integration.lastWebhookAt),
      lastError: integration.lastError,
      hasAccessToken: Boolean(decryptedToken),
      maskedAccessToken: maskSecret(decryptedToken),
      hasAppSecret: Boolean(decryptedSecret),
      maskedAppSecret: maskSecret(decryptedSecret),
      subscribedForms: integration.subscribedForms,
    },
    logs: logs.map((l) => ({
      ...l,
      receivedAtIst: formatIST(l.receivedAt),
    })),
  });
}

export async function saveMetaConfig(req: Request, res: Response): Promise<void> {
  let integration = await MetaIntegration.findOne();
  if (!integration) {
    integration = new MetaIntegration();
  }

  const {
    label,
    pageId,
    pageName,
    appId,
    appSecret,
    pageAccessToken,
    verifyToken,
    pixelId,
    capiEnabled,
    autoNotifyTelegram,
    subscribedForms,
  } = req.body as Record<string, unknown>;

  if (typeof label === 'string') integration.label = label;
  if (typeof pageId === 'string') integration.pageId = pageId.trim();
  if (typeof pageName === 'string') integration.pageName = pageName.trim();
  if (typeof appId === 'string') integration.appId = appId.trim();
  if (typeof verifyToken === 'string' && verifyToken.trim()) {
    integration.verifyToken = verifyToken.trim();
  }
  if (typeof pixelId === 'string') integration.pixelId = pixelId.trim();
  if (typeof capiEnabled === 'boolean') integration.capiEnabled = capiEnabled;
  if (typeof autoNotifyTelegram === 'boolean') {
    integration.autoNotifyTelegram = autoNotifyTelegram;
  }

  if (typeof appSecret === 'string' && appSecret.trim() && !appSecret.includes('••••')) {
    integration.encryptedAppSecret = encryptSecret(appSecret.trim());
  }

  if (
    typeof pageAccessToken === 'string' &&
    pageAccessToken.trim() &&
    !pageAccessToken.includes('••••')
  ) {
    integration.encryptedPageAccessToken = encryptSecret(pageAccessToken.trim());
    integration.status = 'connected';
    integration.lastError = undefined;
  }

  if (Array.isArray(subscribedForms)) {
    integration.subscribedForms = subscribedForms as IMetaFormConfig[];
  }

  await integration.save();
  res.json({ success: true, message: 'Meta integration settings saved securely.' });
}

export async function discoverMetaForms(_req: Request, res: Response): Promise<void> {
  const integration = await MetaIntegration.findOne();
  if (!integration || !integration.pageId || !integration.encryptedPageAccessToken) {
    res.status(400).json({
      success: false,
      message: 'Please save your Meta Page ID and Page Access Token first.',
    });
    return;
  }

  const token = decryptSecret(integration.encryptedPageAccessToken);
  const remoteForms = await fetchPageLeadForms(integration.pageId, token);

  for (const rf of remoteForms) {
    const exists = integration.subscribedForms.find((f) => f.formId === rf.id);
    if (!exists) {
      integration.subscribedForms.push({
        formId: rf.id,
        formName: rf.name,
        enabled: rf.status === 'ACTIVE' || true,
        defaultService: 'QuickLaunch.exe (₹999 Starter)',
        fieldMappings: [],
        totalLeadsSynced: 0,
      });
    } else {
      exists.formName = rf.name;
    }
  }

  integration.status = 'connected';
  integration.lastError = undefined;
  await integration.save();

  res.json({
    success: true,
    count: remoteForms.length,
    subscribedForms: integration.subscribedForms,
  });
}

export async function backfillFormLeads(req: Request, res: Response): Promise<void> {
  const formId = Array.isArray(req.params.formId) ? req.params.formId[0] : req.params.formId;
  const integration = await MetaIntegration.findOne();
  if (!integration || !integration.encryptedPageAccessToken) {
    res.status(400).json({
      success: false,
      message: 'Page Access Token is required for historical backfill.',
    });
    return;
  }

  const token = decryptSecret(integration.encryptedPageAccessToken);
  const formConfig = integration.subscribedForms.find((f) => f.formId === formId);
  const remoteLeads = await fetchFormLeadsBackfill(formId, token, 50);

  let createdCount = 0;
  for (const payload of remoteLeads) {
    const resUpsert = await upsertLeadFromMetaPayload(
      { ...payload, form_id: formId },
      formConfig,
      true,
      'manual_backfill'
    );
    if (resUpsert.created) createdCount += 1;
  }

  if (formConfig) {
    formConfig.totalLeadsSynced += createdCount;
    formConfig.lastSyncedAt = new Date();
  }
  integration.lastWebhookAt = new Date();
  await integration.save();

  res.json({
    success: true,
    fetched: remoteLeads.length,
    newlyImported: createdCount,
    message: `Imported ${createdCount} new leads from form ${formConfig?.formName || formId}.`,
  });
}

export async function simulateMetaLead(req: Request, res: Response): Promise<void> {
  const {
    name = 'Arjun Nair',
    phone = '+91 98470 55123',
    businessName = 'Spice Route Cafe & Bakery',
    district = 'Kochi',
    serviceInterest = 'QuickLaunch.exe (₹999 Starter)',
    formName = 'Malayali.exe ₹999 Website Lead Form',
    campaignName = 'Kerala Reels ₹999 Launch Dec',
    adName = 'Malayalam Hook Reel #02',
    platform = 'ig',
  } = req.body as Record<string, string>;

  const integration = await MetaIntegration.findOne();
  const formConfig =
    integration?.subscribedForms.find((f) => f.formName === formName) ||
    integration?.subscribedForms[0];

  const simLeadgenId = `sim_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
  const simulatedPayload: MetaGraphLeadPayload = {
    id: simLeadgenId,
    created_time: new Date().toISOString(),
    form_id: formConfig?.formId || 'demo_999_kerala_form',
    ad_name: adName,
    adset_name: 'Kerala Business Owners 22-45',
    campaign_name: campaignName,
    platform,
    field_data: [
      { name: 'full_name', values: [name] },
      { name: 'phone_number', values: [phone] },
      { name: 'business_name', values: [businessName] },
      { name: 'city', values: [district] },
      { name: 'service_needed', values: [serviceInterest] },
    ],
  };

  const result = await upsertLeadFromMetaPayload(
    simulatedPayload,
    formConfig,
    true,
    'test_simulation'
  );

  if (integration) {
    integration.lastWebhookAt = new Date();
    if (formConfig && result.created) {
      formConfig.totalLeadsSynced += 1;
      formConfig.lastSyncedAt = new Date();
    }
    await integration.save();
  }

  res.status(201).json({
    success: true,
    leadId: result.leadId,
    submittedAtIst: formatIST(new Date()),
    message: 'Simulated Meta Lead Form submission captured and logged.',
  });
}

export async function dispatchCapiForLead(req: Request, res: Response): Promise<void> {
  const leadId = Array.isArray(req.params.leadId) ? req.params.leadId[0] : req.params.leadId;
  const { eventName = 'QualifiedLead' } = req.body as {
    eventName?: 'Lead' | 'QualifiedLead' | 'Purchase';
  };

  const [lead, integration] = await Promise.all([
    Lead.findById(leadId),
    MetaIntegration.findOne(),
  ]);

  if (!lead) {
    res.status(404).json({ success: false, message: 'Lead not found' });
    return;
  }

  const result = await sendMetaCapiLeadEvent(lead, eventName, integration);
  res.status(result.ok ? 200 : 400).json({ success: result.ok, ...result });
}
