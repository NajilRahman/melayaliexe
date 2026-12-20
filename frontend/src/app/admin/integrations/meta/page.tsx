'use client';

import React, { useEffect, useState } from 'react';
import {
  Share2,
  Copy,
  Check,
  RefreshCw,
  Play,
  ShieldCheck,
  DownloadCloud,
  Loader2,
  Plus,
  Trash2,
} from 'lucide-react';
import { clientApi, getApiBase } from '@/lib/api';
import { AdminShell } from '@/components/admin/AdminShell';

interface MetaFormItem {
  formId: string;
  formName: string;
  enabled: boolean;
  defaultService?: string;
  totalLeadsSynced: number;
  lastSyncedAt?: string;
  fieldMappings: Array<{ metaFieldName: string; crmField: string }>;
}

interface MetaConfigState {
  label: string;
  pageId: string;
  pageName: string;
  appId: string;
  verifyToken: string;
  pixelId: string;
  capiEnabled: boolean;
  autoNotifyTelegram: boolean;
  status: string;
  lastWebhookAtIst: string;
  lastError?: string;
  hasAccessToken: boolean;
  maskedAccessToken: string;
  hasAppSecret: boolean;
  maskedAppSecret: string;
  subscribedForms: MetaFormItem[];
}

interface WebhookLogItem {
  _id: string;
  eventType: string;
  status: string;
  signatureVerified: boolean;
  leadgenId?: string;
  formId?: string;
  httpStatus: number;
  summary: string;
  receivedAtIst: string;
}

export default function MetaIntegrationPage() {
  const [config, setConfig] = useState<MetaConfigState | null>(null);
  const [logs, setLogs] = useState<WebhookLogItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');
  const [copiedKey, setCopiedKey] = useState('');

  const [newAccessToken, setNewAccessToken] = useState('');
  const [newAppSecret, setNewAppSecret] = useState('');

  const [simForm, setSimForm] = useState({
    name: 'Nandana Raj',
    phone: '+91 98952 11408',
    businessName: 'Varkala Cliff Stay',
    district: 'Thiruvananthapuram',
    formName: 'Malayali.exe ₹999 Website Lead Form',
    campaignName: 'Kerala ₹999 Reels Dec',
    platform: 'ig',
  });
  const [simulating, setSimulating] = useState(false);

  async function loadMeta() {
    setLoading(true);
    try {
      const res = await clientApi<{ config: MetaConfigState; logs: WebhookLogItem[] }>(
        '/admin/meta/config'
      );
      setConfig(res.config);
      setLogs(res.logs || []);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadMeta();
  }, []);

  const webhookCallbackUrl = `${getApiBase().replace(/\/api$/, '')}/api/webhooks/meta`;

  function copyText(key: string, text: string) {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(''), 2000);
  }

  async function handleSaveConfig(e: React.FormEvent) {
    e.preventDefault();
    if (!config) return;
    setSaving(true);
    setStatusMsg('');
    try {
      await clientApi('/admin/meta/config', {
        method: 'PUT',
        body: JSON.stringify({
          pageId: config.pageId,
          pageName: config.pageName,
          appId: config.appId,
          verifyToken: config.verifyToken,
          pixelId: config.pixelId,
          capiEnabled: config.capiEnabled,
          autoNotifyTelegram: config.autoNotifyTelegram,
          subscribedForms: config.subscribedForms,
          ...(newAccessToken.trim() ? { pageAccessToken: newAccessToken.trim() } : {}),
          ...(newAppSecret.trim() ? { appSecret: newAppSecret.trim() } : {}),
        }),
      });
      setNewAccessToken('');
      setNewAppSecret('');
      setStatusMsg('Saved Meta integration securely (AES-256 encrypted).');
      await loadMeta();
    } catch (err) {
      setStatusMsg(err instanceof Error ? err.message : 'Save failed');
    } finally {
      setSaving(false);
    }
  }

  async function handleDiscoverForms() {
    setStatusMsg('Querying Meta Graph API for Page Lead Forms...');
    try {
      const res = await clientApi<{ count: number }>('/admin/meta/forms/discover', {
        method: 'POST',
      });
      setStatusMsg(`Discovered ${res.count} lead form(s) from Meta!`);
      await loadMeta();
    } catch (err) {
      setStatusMsg(err instanceof Error ? err.message : 'Discovery failed');
    }
  }

  async function handleBackfill(formId: string) {
    setStatusMsg(`Syncing past leads for form ${formId}...`);
    try {
      const res = await clientApi<{ message: string }>(`/admin/meta/forms/${formId}/sync`, {
        method: 'POST',
      });
      setStatusMsg(res.message);
      await loadMeta();
    } catch (err) {
      setStatusMsg(err instanceof Error ? err.message : 'Backfill failed');
    }
  }

  async function handleSimulate(e: React.FormEvent) {
    e.preventDefault();
    setSimulating(true);
    try {
      const res = await clientApi<{ message: string; submittedAtIst: string }>(
        '/admin/meta/simulate',
        {
          method: 'POST',
          body: JSON.stringify(simForm),
        }
      );
      setStatusMsg(`${res.message} (${res.submittedAtIst})`);
      await loadMeta();
    } finally {
      setSimulating(false);
    }
  }

  function addCustomFormRow() {
    if (!config) return;
    setConfig({
      ...config,
      subscribedForms: [
        ...config.subscribedForms,
        {
          formId: `form_${Date.now()}`,
          formName: 'New Meta Lead Form',
          enabled: true,
          defaultService: 'QuickLaunch.exe (₹999 Starter)',
          totalLeadsSynced: 0,
          fieldMappings: [
            { metaFieldName: 'full_name', crmField: 'name' },
            { metaFieldName: 'phone_number', crmField: 'phone' },
          ],
        },
      ],
    });
  }

  return (
    <AdminShell
      title="Meta Lead Ads & CAPI Integration"
      subtitle="Link Facebook & Instagram Instant Forms, capture exact submission times & test webhooks"
      actions={
        <button
          type="button"
          onClick={() => void handleDiscoverForms()}
          className="inline-flex items-center gap-1.5 rounded-full bg-brand-void px-4 py-2 text-xs font-bold text-brand-lime"
        >
          <RefreshCw className="h-3.5 w-3.5" /> Discover Meta Forms
        </button>
      }
    >
      {loading || !config ? (
        <div className="flex items-center gap-2 text-sm text-brand-slate py-10">
          <Loader2 className="h-4 w-4 animate-spin" /> Loading Meta integration hub...
        </div>
      ) : (
        <div className="space-y-8">
          {statusMsg && (
            <div className="rounded-2xl border border-brand-olive/30 bg-brand-tint/60 px-4 py-3 text-xs font-semibold text-brand-ink">
              {statusMsg}
            </div>
          )}

          {/* Webhook Endpoint Info Card */}
          <div className="clay-obsidian rounded-[28px] text-white p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Share2 className="h-5 w-5 text-brand-lime" />
                <h2 className="text-base font-bold">1. Meta App Webhook Configuration</h2>
              </div>
              <span className="rounded-full bg-brand-lime/15 px-3 py-1 text-xs font-mono text-brand-lime">
                Status: {config.status} • Last Webhook: {config.lastWebhookAtIst}
              </span>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-white/15 bg-white/5 p-3.5">
                <div className="text-[11px] font-mono text-neutral-400">
                  Callback URL (Paste in Meta Developer Console → Webhooks → Page → leadgen)
                </div>
                <div className="mt-1.5 flex items-center justify-between gap-2 font-mono text-xs text-brand-lime">
                  <span className="truncate">{webhookCallbackUrl}</span>
                  <button
                    type="button"
                    onClick={() => copyText('url', webhookCallbackUrl)}
                    className="shrink-0 rounded bg-white/10 px-2 py-1 text-white"
                  >
                    {copiedKey === 'url' ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  </button>
                </div>
              </div>

              <div className="rounded-2xl border border-white/15 bg-white/5 p-3.5">
                <div className="text-[11px] font-mono text-neutral-400">Verify Token</div>
                <div className="mt-1.5 flex items-center justify-between gap-2 font-mono text-xs text-white">
                  <span className="truncate">{config.verifyToken}</span>
                  <button
                    type="button"
                    onClick={() => copyText('token', config.verifyToken)}
                    className="shrink-0 rounded bg-white/10 px-2 py-1"
                  >
                    {copiedKey === 'token' ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-12">
            {/* Left: Credentials & Forms */}
            <form
              onSubmit={handleSaveConfig}
              className="lg:col-span-7 clay-card rounded-[28px] p-6 space-y-5"
            >
              <div className="flex items-center gap-2 border-b border-brand-border pb-3">
                <ShieldCheck className="h-5 w-5 text-brand-olive" />
                <h2 className="text-base font-bold">2. Page Credentials &amp; Conversions API</h2>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 text-xs">
                <div>
                  <label className="block font-semibold text-brand-slate mb-1">Facebook Page ID</label>
                  <input
                    type="text"
                    placeholder="e.g., 1049283749102"
                    value={config.pageId}
                    onChange={(e) => setConfig({ ...config, pageId: e.target.value })}
                    className="w-full rounded-xl border border-brand-border px-3 py-2 font-mono"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-brand-slate mb-1">Meta App ID</label>
                  <input
                    type="text"
                    placeholder="e.g., 88392019283"
                    value={config.appId}
                    onChange={(e) => setConfig({ ...config, appId: e.target.value })}
                    className="w-full rounded-xl border border-brand-border px-3 py-2 font-mono"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block font-semibold text-brand-slate mb-1">
                    System User Long-Lived Page Access Token{' '}
                    {config.hasAccessToken && (
                      <span className="text-brand-olive font-mono">
                        (Saved: {config.maskedAccessToken})
                      </span>
                    )}
                  </label>
                  <input
                    type="password"
                    placeholder={
                      config.hasAccessToken
                        ? 'Leave blank to keep existing encrypted token'
                        : 'Paste EAAG... token from Meta Business Manager'
                    }
                    value={newAccessToken}
                    onChange={(e) => setNewAccessToken(e.target.value)}
                    className="w-full rounded-xl border border-brand-border px-3 py-2 font-mono"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-brand-slate mb-1">
                    Meta App Secret (HMAC){' '}
                    {config.hasAppSecret && (
                      <span className="text-brand-olive font-mono">({config.maskedAppSecret})</span>
                    )}
                  </label>
                  <input
                    type="password"
                    placeholder="Paste App Secret"
                    value={newAppSecret}
                    onChange={(e) => setNewAppSecret(e.target.value)}
                    className="w-full rounded-xl border border-brand-border px-3 py-2 font-mono"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-brand-slate mb-1">
                    Meta Pixel / Dataset ID (for CAPI)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., 4419283019283"
                    value={config.pixelId}
                    onChange={(e) => setConfig({ ...config, pixelId: e.target.value })}
                    className="w-full rounded-xl border border-brand-border px-3 py-2 font-mono"
                  />
                </div>
              </div>

              <label className="flex items-center gap-2.5 text-xs font-semibold cursor-pointer">
                <input
                  type="checkbox"
                  checked={config.capiEnabled}
                  onChange={(e) => setConfig({ ...config, capiEnabled: e.target.checked })}
                  className="rounded border-brand-border"
                />
                Enable Meta Conversions API (CAPI) — feed Won / Qualified CRM deals back to Meta Ads
              </label>

              {/* Linked Forms List */}
              <div className="pt-2 space-y-3 border-t border-brand-border">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-mono font-bold uppercase text-brand-slate">
                    Linked Meta Instant Forms
                  </h3>
                  <button
                    type="button"
                    onClick={addCustomFormRow}
                    className="inline-flex items-center gap-1 text-xs font-bold text-brand-olive"
                  >
                    <Plus className="h-3.5 w-3.5" /> Add Form Mapping
                  </button>
                </div>

                {config.subscribedForms.map((form, idx) => (
                  <div
                    key={form.formId + idx}
                    className="rounded-2xl border border-brand-border bg-brand-canvas p-4 space-y-2.5 text-xs"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <label className="inline-flex items-center gap-2 font-bold">
                        <input
                          type="checkbox"
                          checked={form.enabled}
                          onChange={(e) => {
                            const updated = [...config.subscribedForms];
                            updated[idx] = { ...form, enabled: e.target.checked };
                            setConfig({ ...config, subscribedForms: updated });
                          }}
                        />
                        {form.formName}
                      </label>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[11px] text-brand-olive">
                          {form.totalLeadsSynced} synced
                        </span>
                        <button
                          type="button"
                          onClick={() => void handleBackfill(form.formId)}
                          className="inline-flex items-center gap-1 rounded-full border border-brand-border bg-white px-2.5 py-1 text-[11px] font-semibold hover:border-brand-olive"
                        >
                          <DownloadCloud className="h-3 w-3" /> Backfill
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setConfig({
                              ...config,
                              subscribedForms: config.subscribedForms.filter((_, i) => i !== idx),
                            });
                          }}
                          className="text-red-500 p-1"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        value={form.formId}
                        onChange={(e) => {
                          const updated = [...config.subscribedForms];
                          updated[idx] = { ...form, formId: e.target.value };
                          setConfig({ ...config, subscribedForms: updated });
                        }}
                        placeholder="Meta Form ID"
                        className="rounded-lg border border-brand-border bg-white px-2.5 py-1.5 font-mono text-[11px]"
                      />
                      <input
                        type="text"
                        value={form.formName}
                        onChange={(e) => {
                          const updated = [...config.subscribedForms];
                          updated[idx] = { ...form, formName: e.target.value };
                          setConfig({ ...config, subscribedForms: updated });
                        }}
                        placeholder="Form Name"
                        className="rounded-lg border border-brand-border bg-white px-2.5 py-1.5 text-[11px]"
                      />
                    </div>
                  </div>
                ))}
              </div>

              <button
                type="submit"
                disabled={saving}
                className="w-full rounded-full bg-brand-void py-3 text-xs font-bold text-brand-lime hover:bg-neutral-900"
              >
                {saving ? 'Encrypting & Saving...' : 'Save Meta Configuration'}
              </button>
            </form>

            {/* Right: Live Simulator */}
            <div className="lg:col-span-5 space-y-6">
              <form
                onSubmit={handleSimulate}
                className="clay-card rounded-[28px] p-6 space-y-4"
              >
                <div className="flex items-center gap-2 border-b border-brand-border pb-3">
                  <Play className="h-4 w-4 text-brand-olive" />
                  <h2 className="text-base font-bold">3. Test Lead Form Simulator</h2>
                </div>
                <p className="text-xs text-brand-slate">
                  Simulate an Instagram/Facebook Instant Form submission right now to verify exact
                  IST timestamp logging and CRM routing before launching live ads.
                </p>

                <div className="space-y-3 text-xs">
                  <input
                    type="text"
                    required
                    value={simForm.name}
                    onChange={(e) => setSimForm({ ...simForm, name: e.target.value })}
                    placeholder="Lead Name"
                    className="w-full rounded-xl border border-brand-border px-3 py-2"
                  />
                  <input
                    type="tel"
                    required
                    value={simForm.phone}
                    onChange={(e) => setSimForm({ ...simForm, phone: e.target.value })}
                    placeholder="Phone"
                    className="w-full rounded-xl border border-brand-border px-3 py-2 font-mono"
                  />
                  <input
                    type="text"
                    value={simForm.businessName}
                    onChange={(e) => setSimForm({ ...simForm, businessName: e.target.value })}
                    placeholder="Business Name"
                    className="w-full rounded-xl border border-brand-border px-3 py-2"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={simForm.district}
                      onChange={(e) => setSimForm({ ...simForm, district: e.target.value })}
                      placeholder="District"
                      className="rounded-xl border border-brand-border px-3 py-2"
                    />
                    <select
                      value={simForm.platform}
                      onChange={(e) => setSimForm({ ...simForm, platform: e.target.value })}
                      className="rounded-xl border border-brand-border px-3 py-2 bg-white"
                    >
                      <option value="ig">Instagram (ig)</option>
                      <option value="fb">Facebook (fb)</option>
                    </select>
                  </div>
                  <input
                    type="text"
                    value={simForm.campaignName}
                    onChange={(e) => setSimForm({ ...simForm, campaignName: e.target.value })}
                    placeholder="Campaign Name"
                    className="w-full rounded-xl border border-brand-border px-3 py-2"
                  />
                </div>

                <button
                  type="submit"
                  disabled={simulating}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-brand-tint border border-brand-olive/40 py-2.5 text-xs font-bold text-brand-olive hover:bg-brand-lime hover:text-brand-void transition-colors"
                >
                  {simulating ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Play className="h-3.5 w-3.5" />}
                  Simulate Meta Instant Form Lead
                </button>
              </form>
            </div>
          </div>

          {/* Webhook Logs Table */}
          <div className="clay-card rounded-[28px] overflow-hidden">
            <div className="px-6 py-4 border-b border-brand-border font-bold text-sm">
              Webhook &amp; Sync Audit Log (Latest 30)
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-brand-canvas border-b border-brand-border font-mono uppercase text-brand-slate">
                  <tr>
                    <th className="px-4 py-3">Time (IST)</th>
                    <th className="px-4 py-3">Event</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">HMAC Sig</th>
                    <th className="px-4 py-3">Summary</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-border">
                  {logs.map((log) => (
                    <tr key={log._id}>
                      <td className="px-4 py-3 font-mono whitespace-nowrap">
                        {log.receivedAtIst}
                      </td>
                      <td className="px-4 py-3 font-mono">{log.eventType}</td>
                      <td className="px-4 py-3">
                        <span
                          className={`rounded-full px-2 py-0.5 font-mono font-bold ${
                            log.status === 'success'
                              ? 'bg-brand-tint text-brand-olive'
                              : 'bg-red-100 text-red-700'
                          }`}
                        >
                          {log.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 font-mono">
                        {log.signatureVerified ? 'Verified' : 'Unsigned'}
                      </td>
                      <td className="px-4 py-3 text-brand-slate">{log.summary}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </AdminShell>
  );
}
