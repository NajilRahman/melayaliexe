import { env } from '../config/env';
import { IMetaFormConfig } from '../models/MetaIntegration';
import { LeadSource } from '../models/Lead';

export interface MetaRawField {
  name: string;
  values: string[];
}

export interface MetaGraphLeadPayload {
  id: string;
  created_time?: string;
  field_data?: MetaRawField[];
  ad_id?: string;
  ad_name?: string;
  adset_id?: string;
  adset_name?: string;
  campaign_id?: string;
  campaign_name?: string;
  form_id?: string;
  platform?: string;
}

export interface MetaGraphFormSummary {
  id: string;
  name: string;
  status?: string;
  leads_count?: number;
  created_time?: string;
}

const GRAPH_BASE = `https://graph.facebook.com/${env.metaGraphVersion}`;

export async function fetchMetaLeadDetails(
  leadgenId: string,
  pageAccessToken: string
): Promise<MetaGraphLeadPayload> {
  const fields = [
    'id',
    'created_time',
    'field_data',
    'ad_id',
    'ad_name',
    'adset_id',
    'adset_name',
    'campaign_id',
    'campaign_name',
    'form_id',
    'platform',
  ].join(',');

  const url = `${GRAPH_BASE}/${encodeURIComponent(leadgenId)}?fields=${fields}&access_token=${encodeURIComponent(pageAccessToken)}`;
  const res = await fetch(url);
  const data = (await res.json()) as MetaGraphLeadPayload & { error?: { message: string } };

  if (!res.ok || data.error) {
    throw new Error(data.error?.message || `Meta Graph API returned HTTP ${res.status}`);
  }
  return data;
}

export async function fetchPageLeadForms(
  pageId: string,
  pageAccessToken: string
): Promise<MetaGraphFormSummary[]> {
  const url = `${GRAPH_BASE}/${encodeURIComponent(pageId)}/leadgen_forms?fields=id,name,status,leads_count,created_time&access_token=${encodeURIComponent(pageAccessToken)}`;
  const res = await fetch(url);
  const data = (await res.json()) as {
    data?: MetaGraphFormSummary[];
    error?: { message: string };
  };

  if (!res.ok || data.error) {
    throw new Error(data.error?.message || `Failed to fetch Meta forms (HTTP ${res.status})`);
  }
  return data.data || [];
}

export async function fetchFormLeadsBackfill(
  formId: string,
  pageAccessToken: string,
  limit = 50
): Promise<MetaGraphLeadPayload[]> {
  const fields = [
    'id',
    'created_time',
    'field_data',
    'ad_id',
    'ad_name',
    'adset_id',
    'adset_name',
    'campaign_id',
    'campaign_name',
    'platform',
  ].join(',');

  const url = `${GRAPH_BASE}/${encodeURIComponent(formId)}/leads?fields=${fields}&limit=${limit}&access_token=${encodeURIComponent(pageAccessToken)}`;
  const res = await fetch(url);
  const data = (await res.json()) as {
    data?: MetaGraphLeadPayload[];
    error?: { message: string };
  };

  if (!res.ok || data.error) {
    throw new Error(data.error?.message || `Failed to backfill form leads (HTTP ${res.status})`);
  }
  return data.data || [];
}

export function mapMetaFieldDataToLead(
  rawFieldData: MetaRawField[] = [],
  formConfig?: IMetaFormConfig,
  platform?: string
): {
  name: string;
  phone: string;
  email?: string;
  businessName?: string;
  district?: string;
  serviceInterest?: string;
  estimatedBudget?: string;
  message?: string;
  source: LeadSource;
} {
  const mapped: Record<string, string> = {};
  const extraAnswers: string[] = [];

  for (const field of rawFieldData) {
    const val = (field.values || []).join(', ').trim();
    if (!val) continue;

    const customMap = formConfig?.fieldMappings?.find(
      (m) => m.metaFieldName.toLowerCase() === field.name.toLowerCase()
    );

    if (customMap) {
      mapped[customMap.crmField] = val;
      continue;
    }

    const key = field.name.toLowerCase();
    if (key.includes('full_name') || key === 'name' || key.includes('first_name')) {
      mapped.name = mapped.name ? `${mapped.name} ${val}` : val;
    } else if (key.includes('phone') || key.includes('mobile') || key.includes('whatsapp')) {
      mapped.phone = val;
    } else if (key.includes('email')) {
      mapped.email = val;
    } else if (key.includes('business') || key.includes('company') || key.includes('shop')) {
      mapped.businessName = val;
    } else if (key.includes('district') || key.includes('city') || key.includes('location')) {
      mapped.district = val;
    } else if (key.includes('service') || key.includes('website_type') || key.includes('need')) {
      mapped.serviceInterest = val;
    } else if (key.includes('budget') || key.includes('price')) {
      mapped.estimatedBudget = val;
    } else {
      extraAnswers.push(`${field.name}: ${val}`);
    }
  }

  const combinedMessage = [mapped.message, ...extraAnswers].filter(Boolean).join(' | ');
  const source: LeadSource =
    platform?.toLowerCase() === 'fb' || platform?.toLowerCase() === 'facebook'
      ? 'meta_fb'
      : 'meta_ig';

  return {
    name: mapped.name || 'Meta Lead User',
    phone: mapped.phone || 'Not Provided',
    email: mapped.email,
    businessName: mapped.businessName,
    district: mapped.district || 'Kerala',
    serviceInterest: mapped.serviceInterest || formConfig?.defaultService || 'QuickLaunch.exe (₹999 Starter)',
    estimatedBudget: mapped.estimatedBudget,
    message: combinedMessage || undefined,
    source,
  };
}
