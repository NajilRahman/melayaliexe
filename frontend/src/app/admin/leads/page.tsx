'use client';

import React, { useCallback, useEffect, useState } from 'react';
import {
  Search,
  Download,
  Plus,
  MessageCircle,
  Clock,
  CheckCircle2,
  Send,
  Trash2,
  X,
  Zap,
  AlertTriangle,
  LayoutGrid,
  List,
  Loader2,
} from 'lucide-react';
import { clientApi, getApiBase } from '@/lib/api';
import { AdminShell } from '@/components/admin/AdminShell';
import { LeadItem } from '@/lib/types';

const STATUS_COLUMNS: Array<{ id: LeadItem['status']; label: string }> = [
  { id: 'new', label: 'New' },
  { id: 'contacted', label: 'Contacted' },
  { id: 'discovery', label: 'Discovery' },
  { id: 'proposal_sent', label: 'Proposal Sent' },
  { id: 'won', label: 'Won' },
  { id: 'lost', label: 'Lost' },
];

function extractTenDigits(phone: string): string {
  const digits = (phone || '').replace(/\D/g, '');
  return digits.length >= 10 ? digits.slice(-10) : digits;
}

export default function AdminLeadsPage() {
  const [leads, setLeads] = useState<LeadItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'table' | 'kanban'>('table');

  const [sourceFilter, setSourceFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');

  const [selectedLead, setSelectedLead] = useState<LeadItem | null>(null);
  const [noteText, setNoteText] = useState('');
  const [savingLead, setSavingLead] = useState(false);
  const [capiStatusMsg, setCapiStatusMsg] = useState('');

  const [showManualModal, setShowManualModal] = useState(false);
  const [manualForm, setManualForm] = useState({
    name: '',
    phone: '',
    businessName: '',
    district: 'Kochi',
    serviceInterest: 'Business.exe (₹2,999+ Business Website)',
    dealValueInr: '2999',
    message: '',
  });

  const loadLeads = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (sourceFilter !== 'all') params.set('source', sourceFilter);
      if (statusFilter !== 'all') params.set('status', statusFilter);
      if (search.trim()) params.set('search', search.trim());
      if (fromDate) params.set('fromDate', fromDate);
      if (toDate) params.set('toDate', toDate);
      params.set('limit', '100');

      const res = await clientApi<{ leads: LeadItem[] }>(`/admin/leads?${params.toString()}`);
      setLeads(res.leads || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [sourceFilter, statusFilter, search, fromDate, toDate]);

  useEffect(() => {
    void loadLeads();
  }, [loadLeads]);

  async function handleUpdateLead(id: string, patch: Record<string, unknown>) {
    setSavingLead(true);
    try {
      const res = await clientApi<{ lead: LeadItem }>(`/admin/leads/${id}`, {
        method: 'PATCH',
        body: JSON.stringify(patch),
      });
      setLeads((prev) => prev.map((l) => (l._id === id ? res.lead : l)));
      if (selectedLead?._id === id) setSelectedLead(res.lead);
    } finally {
      setSavingLead(false);
    }
  }

  async function handleAddNote(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedLead || !noteText.trim()) return;
    const res = await clientApi<{ lead: LeadItem }>(`/admin/leads/${selectedLead._id}/notes`, {
      method: 'POST',
      body: JSON.stringify({ text: noteText.trim() }),
    });
    const updated = { ...selectedLead, notes: res.lead.notes };
    setSelectedLead(updated);
    setLeads((prev) => prev.map((l) => (l._id === selectedLead._id ? updated : l)));
    setNoteText('');
  }

  async function handleDeleteLead(id: string) {
    if (!confirm('Delete this lead permanently?')) return;
    await clientApi(`/admin/leads/${id}`, { method: 'DELETE' });
    setLeads((prev) => prev.filter((l) => l._id !== id));
    if (selectedLead?._id === id) setSelectedLead(null);
  }

  async function handleCreateManual(e: React.FormEvent) {
    e.preventDefault();
    await clientApi('/admin/leads', {
      method: 'POST',
      body: JSON.stringify({
        ...manualForm,
        dealValueInr: Number(manualForm.dealValueInr) || 0,
      }),
    });
    setShowManualModal(false);
    setManualForm({
      name: '',
      phone: '',
      businessName: '',
      district: 'Kochi',
      serviceInterest: 'BusinessPro.exe (Multi-Page SEO)',
      dealValueInr: '8999',
      message: '',
    });
    void loadLeads();
  }

  async function handleCapiSync(eventName: 'QualifiedLead' | 'Purchase') {
    if (!selectedLead) return;
    setCapiStatusMsg('Sending to Meta CAPI...');
    try {
      const res = await clientApi<{ detail: string }>(
        `/admin/meta/capi/${selectedLead._id}`,
        {
          method: 'POST',
          body: JSON.stringify({ eventName }),
        }
      );
      setCapiStatusMsg(res.detail);
      void loadLeads();
    } catch (err) {
      setCapiStatusMsg(err instanceof Error ? err.message : 'CAPI dispatch failed');
    }
  }

  function handleExportCsv() {
    const token = localStorage.getItem('malayali_admin_jwt') || '';
    const params = new URLSearchParams();
    if (statusFilter !== 'all') params.set('status', statusFilter);
    if (sourceFilter !== 'all') params.set('source', sourceFilter);
    fetch(`${getApiBase()}/admin/leads/export/csv?${params.toString()}`, {
      credentials: 'include',
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    })
      .then((r) => r.text())
      .then((csv) => {
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'malayali-exe-leads.csv';
        a.click();
        URL.revokeObjectURL(url);
      });
  }

  return (
    <AdminShell
      title="Unified Leads CRM"
      subtitle="Meta Instant Forms, Chaya Estimator & Website leads with exact IST submission time"
      actions={
        <>
          <div className="inline-flex rounded-full border border-brand-border bg-white p-0.5 text-xs">
            <button
              type="button"
              onClick={() => setViewMode('table')}
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 font-semibold ${
                viewMode === 'table' ? 'bg-brand-void text-brand-lime' : 'text-brand-slate'
              }`}
            >
              <List className="h-3.5 w-3.5" /> Table
            </button>
            <button
              type="button"
              onClick={() => setViewMode('kanban')}
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 font-semibold ${
                viewMode === 'kanban' ? 'bg-brand-void text-brand-lime' : 'text-brand-slate'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" /> Kanban
            </button>
          </div>
          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-white px-3.5 py-2 text-xs font-bold hover:border-brand-olive"
          >
            <Download className="h-3.5 w-3.5" /> Export CSV
          </button>
          <button
            type="button"
            onClick={() => setShowManualModal(true)}
            className="inline-flex items-center gap-1.5 rounded-full bg-brand-void px-4 py-2 text-xs font-bold text-brand-lime"
          >
            <Plus className="h-3.5 w-3.5" /> Add Lead
          </button>
        </>
      }
    >
      {/* Filters Bar */}
      <div className="clay-card-sm rounded-[24px] p-4 mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <div className="relative lg:col-span-2">
          <Search className="h-4 w-4 text-brand-slate absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search name, phone, business, Meta campaign..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-brand-border pl-9 pr-3 py-2 text-xs focus:border-brand-olive focus:outline-none"
          />
        </div>
        <select
          value={sourceFilter}
          onChange={(e) => setSourceFilter(e.target.value)}
          className="rounded-xl border border-brand-border px-3 py-2 text-xs bg-white"
        >
          <option value="all">All Sources</option>
          <option value="meta_ig">Meta Instagram Ad</option>
          <option value="meta_fb">Meta Facebook Ad</option>
          <option value="chaya_estimator">Chaya Estimator</option>
          <option value="website_form">Website Form</option>
          <option value="manual">Manual Entry</option>
        </select>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-xl border border-brand-border px-3 py-2 text-xs bg-white"
        >
          <option value="all">All Stages</option>
          {STATUS_COLUMNS.map((s) => (
            <option key={s.id} value={s.id}>
              {s.label}
            </option>
          ))}
        </select>
        <div className="flex items-center gap-2">
          <input
            type="date"
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
            title="From submission date"
            className="w-full rounded-xl border border-brand-border px-2 py-1.5 text-[11px]"
          />
          <input
            type="date"
            value={toDate}
            onChange={(e) => setToDate(e.target.value)}
            title="To submission date"
            className="w-full rounded-xl border border-brand-border px-2 py-1.5 text-[11px]"
          />
        </div>
      </div>

      {loading ? (
        <div className="flex items-center gap-2 text-sm text-brand-slate py-12">
          <Loader2 className="h-4 w-4 animate-spin" /> Loading CRM inbox...
        </div>
      ) : viewMode === 'table' ? (
        <div className="clay-card-sm rounded-[24px] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-brand-canvas border-b border-brand-border font-mono uppercase text-brand-slate">
                <tr>
                  <th className="px-4 py-3">Client / Business</th>
                  <th className="px-4 py-3">Source &amp; Meta Form</th>
                  <th className="px-4 py-3">Service / Value</th>
                  <th className="px-4 py-3">Submitted At (IST)</th>
                  <th className="px-4 py-3">Stage &amp; SLA</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-border">
                {leads.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-10 text-center text-brand-slate">
                      No leads match these filters yet.
                    </td>
                  </tr>
                ) : (
                  leads.map((lead) => {
                    const waDigits = extractTenDigits(lead.phone);
                    return (
                      <tr
                        key={lead._id}
                        onClick={() => {
                          setSelectedLead(lead);
                          setCapiStatusMsg('');
                        }}
                        className="cursor-pointer hover:bg-brand-canvas/80 transition-colors"
                      >
                        <td className="px-4 py-3.5">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-brand-ink text-sm">{lead.name}</span>
                            {lead.isDuplicate && (
                              <span
                                title="Duplicate phone detected"
                                className="inline-flex items-center gap-0.5 rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-semibold text-amber-800"
                              >
                                <AlertTriangle className="h-2.5 w-2.5" /> Repeat
                              </span>
                            )}
                          </div>
                          <div className="font-mono text-brand-slate mt-0.5">{lead.phone}</div>
                          {lead.businessName && (
                            <div className="text-[11px] text-brand-olive font-medium">
                              {lead.businessName} • {lead.district || 'Kerala'}
                            </div>
                          )}
                        </td>

                        <td className="px-4 py-3.5">
                          <span className="inline-flex rounded-full bg-brand-tint px-2.5 py-0.5 font-mono font-bold text-brand-olive">
                            {lead.source}
                          </span>
                          {lead.meta?.formName && (
                            <div className="mt-1 text-[11px] font-medium text-brand-ink">
                              {lead.meta.formName}
                            </div>
                          )}
                          {lead.meta?.campaignName && (
                            <div className="text-[10px] text-brand-slate">
                              Ad: {lead.meta.campaignName}
                            </div>
                          )}
                        </td>

                        <td className="px-4 py-3.5">
                          <div className="font-semibold text-brand-ink">
                            {lead.serviceInterest || 'General Inquiry'}
                          </div>
                          <div className="font-mono text-[11px] text-brand-slate mt-0.5">
                            {lead.dealValueInr
                              ? `₹${lead.dealValueInr.toLocaleString('en-IN')}`
                              : lead.estimatedBudget || '—'}
                          </div>
                        </td>

                        <td className="px-4 py-3.5 font-mono text-[11px]">
                          <div className="font-semibold text-brand-ink">{lead.submittedAtIst}</div>
                          {lead.responseTimeMinutes !== undefined &&
                          lead.responseTimeMinutes !== null ? (
                            <span className="inline-flex items-center gap-1 text-brand-olive mt-0.5">
                              <Zap className="h-3 w-3" /> Replied in {lead.responseTimeMinutes}m
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-amber-700 mt-0.5">
                              <Clock className="h-3 w-3" /> Awaiting 1st reply
                            </span>
                          )}
                        </td>

                        <td className="px-4 py-3.5" onClick={(e) => e.stopPropagation()}>
                          <select
                            value={lead.status}
                            onChange={(e) =>
                              void handleUpdateLead(lead._id, { status: e.target.value })
                            }
                            className="rounded-lg border border-brand-border bg-white px-2.5 py-1 text-xs font-semibold"
                          >
                            {STATUS_COLUMNS.map((s) => (
                              <option key={s.id} value={s.id}>
                                {s.label}
                              </option>
                            ))}
                          </select>
                        </td>

                        <td
                          className="px-4 py-3.5 text-right space-x-2 whitespace-nowrap"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {waDigits && (
                            <a
                              href={`https://wa.me/91${waDigits}?text=${encodeURIComponent(
                                `Hi ${lead.name}! Thanks for contacting Malayali.exe regarding ${
                                  lead.serviceInterest || 'your website'
                                }.`
                              )}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 rounded-full bg-brand-void px-3 py-1.5 text-[11px] font-bold text-brand-lime"
                            >
                              <MessageCircle className="h-3 w-3" /> WhatsApp
                            </a>
                          )}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* Kanban Pipeline Board */
        <div className="grid gap-4 md:grid-cols-3 xl:grid-cols-6">
          {STATUS_COLUMNS.map((col) => {
            const colLeads = leads.filter((l) => l.status === col.id);
            return (
              <div
                key={col.id}
                className="clay-card-sm rounded-[24px] p-3 space-y-3"
              >
                <div className="flex items-center justify-between border-b border-brand-border pb-2">
                  <span className="text-xs font-mono font-bold uppercase">{col.label}</span>
                  <span className="rounded-full bg-brand-tint px-2 py-0.5 text-[10px] font-bold text-brand-olive">
                    {colLeads.length}
                  </span>
                </div>
                <div className="space-y-2.5">
                  {colLeads.map((lead) => (
                    <div
                      key={lead._id}
                      onClick={() => setSelectedLead(lead)}
                      className="cursor-pointer rounded-xl border border-brand-border bg-brand-canvas p-3 hover:border-brand-olive transition-colors space-y-1.5"
                    >
                      <div className="font-bold text-xs text-brand-ink">{lead.name}</div>
                      <div className="text-[11px] text-brand-slate truncate">
                        {lead.businessName || lead.district || lead.phone}
                      </div>
                      <div className="flex items-center justify-between text-[10px] font-mono pt-1">
                        <span className="text-brand-olive font-semibold">{lead.source}</span>
                        <span>
                          {lead.dealValueInr
                            ? `₹${lead.dealValueInr.toLocaleString('en-IN')}`
                            : ''}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Lead Detail Slide-Over Drawer */}
      {selectedLead && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-xs">
          <div className="w-full max-w-xl bg-white h-full overflow-y-auto p-6 shadow-2xl space-y-6">
            <div className="flex items-start justify-between border-b border-brand-border pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-brand-tint px-2.5 py-0.5 text-[11px] font-mono font-bold text-brand-olive">
                    {selectedLead.source}
                  </span>
                  <span className="text-xs font-mono text-brand-slate">
                    Submitted: {selectedLead.submittedAtIst}
                  </span>
                </div>
                <h2 className="mt-2 text-2xl font-extrabold text-brand-ink">{selectedLead.name}</h2>
                <p className="text-sm font-mono text-brand-slate">
                  {selectedLead.phone} {selectedLead.email ? `• ${selectedLead.email}` : ''}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedLead(null)}
                className="rounded-lg border border-brand-border p-1.5"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Quick Action Strip */}
            <div className="flex flex-wrap gap-2">
              {extractTenDigits(selectedLead.phone) && (
                <a
                  href={`https://wa.me/91${extractTenDigits(selectedLead.phone)}?text=${encodeURIComponent(
                    `Namaskaram ${selectedLead.name}! This is Malayali.exe regarding your ${
                      selectedLead.serviceInterest || 'website'
                    } inquiry.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-brand-void px-4 py-2 text-xs font-bold text-brand-lime"
                >
                  <MessageCircle className="h-3.5 w-3.5" /> WhatsApp Reply
                </a>
              )}

              {!selectedLead.firstContactedAt && (
                <button
                  type="button"
                  disabled={savingLead}
                  onClick={() =>
                    void handleUpdateLead(selectedLead._id, { markContactedNow: true })
                  }
                  className="inline-flex items-center gap-1.5 rounded-full border border-brand-olive bg-brand-tint/60 px-4 py-2 text-xs font-bold text-brand-olive"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" /> Mark Contacted Now
                </button>
              )}

              <button
                type="button"
                onClick={() => void handleDeleteLead(selectedLead._id)}
                className="inline-flex items-center gap-1 rounded-full border border-red-200 px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50 ml-auto"
              >
                <Trash2 className="h-3.5 w-3.5" /> Delete
              </button>
            </div>

            {/* Deal & Pipeline Controls */}
            <div className="grid grid-cols-2 gap-4 rounded-2xl border border-brand-border bg-brand-canvas p-4">
              <div>
                <label className="block text-[11px] font-mono uppercase text-brand-slate mb-1">
                  Pipeline Stage
                </label>
                <select
                  value={selectedLead.status}
                  onChange={(e) =>
                    void handleUpdateLead(selectedLead._id, { status: e.target.value })
                  }
                  className="w-full rounded-xl border border-brand-border bg-white px-3 py-2 text-xs font-semibold"
                >
                  {STATUS_COLUMNS.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-mono uppercase text-brand-slate mb-1">
                  Deal Value (₹ INR)
                </label>
                <input
                  type="number"
                  defaultValue={selectedLead.dealValueInr || 0}
                  onBlur={(e) =>
                    void handleUpdateLead(selectedLead._id, {
                      dealValueInr: Number(e.target.value) || 0,
                    })
                  }
                  className="w-full rounded-xl border border-brand-border bg-white px-3 py-2 text-xs font-mono"
                />
              </div>
            </div>

            {/* Lead Details & Meta Attribution */}
            <div className="space-y-3 rounded-2xl border border-brand-border p-4 text-xs">
              <div className="font-mono font-bold uppercase text-brand-slate">
                Submission &amp; Attribution Details
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <span className="text-brand-slate">Business:</span>{' '}
                  <strong>{selectedLead.businessName || '—'}</strong>
                </div>
                <div>
                  <span className="text-brand-slate">District:</span>{' '}
                  <strong>{selectedLead.district || '—'}</strong>
                </div>
                <div>
                  <span className="text-brand-slate">Service:</span>{' '}
                  <strong>{selectedLead.serviceInterest || '—'}</strong>
                </div>
                <div>
                  <span className="text-brand-slate">Budget:</span>{' '}
                  <strong>{selectedLead.estimatedBudget || '—'}</strong>
                </div>
                <div>
                  <span className="text-brand-slate">Exact Submit Time:</span>{' '}
                  <strong className="font-mono">{selectedLead.submittedAtIst}</strong>
                </div>
                <div>
                  <span className="text-brand-slate">First Contacted:</span>{' '}
                  <strong className="font-mono">
                    {selectedLead.firstContactedAtIst || 'Not yet'}
                  </strong>
                </div>
              </div>

              {selectedLead.message && (
                <div className="rounded-xl bg-brand-canvas p-3 text-brand-ink">
                  <div className="text-[10px] font-mono uppercase text-brand-slate mb-1">
                    Message / Answers
                  </div>
                  {selectedLead.message}
                </div>
              )}

              {selectedLead.meta?.leadgenId && (
                <div className="rounded-xl border border-brand-olive/20 bg-brand-tint/30 p-3 space-y-2">
                  <div className="font-mono font-bold text-brand-olive">
                    Meta Instant Form Attribution
                  </div>
                  <div className="grid grid-cols-2 gap-1.5 text-[11px]">
                    <div>Form: {selectedLead.meta.formName || selectedLead.meta.formId}</div>
                    <div>Platform: {selectedLead.meta.platform || 'ig'}</div>
                    <div>Campaign: {selectedLead.meta.campaignName || '—'}</div>
                    <div>Ad: {selectedLead.meta.adName || '—'}</div>
                  </div>
                  {selectedLead.meta.rawFieldData && selectedLead.meta.rawFieldData.length > 0 && (
                    <div className="pt-2 border-t border-brand-olive/15 space-y-1">
                      {selectedLead.meta.rawFieldData.map((f, idx) => (
                        <div key={idx} className="font-mono text-[11px]">
                          <span className="text-brand-slate">{f.name}:</span>{' '}
                          <span className="font-semibold">{(f.values || []).join(', ')}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="pt-2 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => void handleCapiSync('QualifiedLead')}
                      className="rounded-full bg-brand-void px-3 py-1 text-[11px] font-bold text-brand-lime"
                    >
                      Send CAPI QualifiedLead
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleCapiSync('Purchase')}
                      className="rounded-full border border-brand-olive px-3 py-1 text-[11px] font-bold text-brand-olive"
                    >
                      Send CAPI Won/Purchase
                    </button>
                  </div>
                  {capiStatusMsg && (
                    <div className="text-[11px] font-mono text-brand-ink pt-1">
                      {capiStatusMsg}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Notes Thread */}
            <div className="space-y-3">
              <div className="text-xs font-mono font-bold uppercase text-brand-slate">
                Follow-Up Notes
              </div>
              <form onSubmit={handleAddNote} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Add call outcome, follow-up date or quote note..."
                  value={noteText}
                  onChange={(e) => setNoteText(e.target.value)}
                  className="flex-1 rounded-xl border border-brand-border px-3 py-2 text-xs focus:border-brand-olive focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1 rounded-xl bg-brand-void px-4 py-2 text-xs font-bold text-brand-lime"
                >
                  <Send className="h-3.5 w-3.5" /> Add
                </button>
              </form>
              <div className="space-y-2">
                {(selectedLead.notes || []).map((n, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-brand-border bg-brand-canvas p-3 text-xs"
                  >
                    <p className="text-brand-ink">{n.text}</p>
                    <div className="text-[10px] font-mono text-brand-slate mt-1">
                      {n.author} • {new Date(n.createdAt).toLocaleString('en-IN')}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Manual Lead Modal */}
      {showManualModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-3xl bg-white p-6 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold">Add Manual / Instagram DM Lead</h3>
              <button type="button" onClick={() => setShowManualModal(false)}>
                <X className="h-4 w-4" />
              </button>
            </div>
            <form onSubmit={handleCreateManual} className="space-y-3 text-xs">
              <input
                type="text"
                required
                placeholder="Client Name *"
                value={manualForm.name}
                onChange={(e) => setManualForm({ ...manualForm, name: e.target.value })}
                className="w-full rounded-xl border border-brand-border px-3 py-2"
              />
              <input
                type="tel"
                required
                placeholder="Phone / WhatsApp *"
                value={manualForm.phone}
                onChange={(e) => setManualForm({ ...manualForm, phone: e.target.value })}
                className="w-full rounded-xl border border-brand-border px-3 py-2"
              />
              <input
                type="text"
                placeholder="Business Name"
                value={manualForm.businessName}
                onChange={(e) => setManualForm({ ...manualForm, businessName: e.target.value })}
                className="w-full rounded-xl border border-brand-border px-3 py-2"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  placeholder="District"
                  value={manualForm.district}
                  onChange={(e) => setManualForm({ ...manualForm, district: e.target.value })}
                  className="rounded-xl border border-brand-border px-3 py-2"
                />
                <input
                  type="number"
                  placeholder="Deal Value (INR)"
                  value={manualForm.dealValueInr}
                  onChange={(e) => setManualForm({ ...manualForm, dealValueInr: e.target.value })}
                  className="rounded-xl border border-brand-border px-3 py-2"
                />
              </div>
              <textarea
                rows={2}
                placeholder="Notes / IG DM context"
                value={manualForm.message}
                onChange={(e) => setManualForm({ ...manualForm, message: e.target.value })}
                className="w-full rounded-xl border border-brand-border px-3 py-2"
              />
              <button
                type="submit"
                className="w-full rounded-full bg-brand-void py-2.5 text-xs font-bold text-brand-lime"
              >
                Save Lead to CRM
              </button>
            </form>
          </div>
        </div>
      )}
    </AdminShell>
  );
}
