import { env } from '../config/env';
import { ILead, normalizeIndianPhone } from '../models/Lead';
import { formatIST } from '../utils/istTime';

export async function notifyNewLead(lead: ILead): Promise<void> {
  const digits = normalizeIndianPhone(lead.phone);
  const waLink = digits ? `https://wa.me/91${digits}` : '';
  const submittedIst = formatIST(lead.submittedAt);

  const lines = [
    `*NEW LEAD — Malayali.exe*`,
    `*Name:* ${lead.name}`,
    `*Phone:* ${lead.phone}`,
    lead.businessName ? `*Business:* ${lead.businessName}` : null,
    lead.district ? `*District:* ${lead.district}` : null,
    lead.serviceInterest ? `*Service:* ${lead.serviceInterest}` : null,
    lead.estimatedBudget ? `*Budget:* ${lead.estimatedBudget}` : null,
    `*Source:* ${lead.source.toUpperCase()}`,
    lead.meta?.formName ? `*Meta Form:* ${lead.meta.formName}` : null,
    lead.meta?.campaignName ? `*Campaign:* ${lead.meta.campaignName}` : null,
    `*Submitted:* ${submittedIst}`,
    waLink ? `*Instant WhatsApp:* ${waLink}` : null,
  ].filter(Boolean);

  const textMessage = lines.join('\n');

  if (env.telegramBotToken && env.telegramChatId) {
    try {
      await fetch(`https://api.telegram.org/bot${env.telegramBotToken}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: env.telegramChatId,
          text: textMessage,
          parse_mode: 'Markdown',
        }),
      });
    } catch (err) {
      console.warn('[Telegram Notify Failed]', err);
    }
  }

  if (env.whatsappNotifyUrl) {
    try {
      await fetch(env.whatsappNotifyUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          leadId: lead._id,
          name: lead.name,
          phone: lead.phone,
          source: lead.source,
          submittedAtIst: submittedIst,
          waLink,
          textMessage,
        }),
      });
    } catch (err) {
      console.warn('[Webhook Notify Failed]', err);
    }
  }
}
