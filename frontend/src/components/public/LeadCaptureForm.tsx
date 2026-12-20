'use client';

import React, { useState } from 'react';
import { CheckCircle2, Send, MessageCircle } from 'lucide-react';
import { LogoSpinner } from '@/components/ui/LogoSpinner';
import { clientApi } from '@/lib/api';

const KERALA_DISTRICTS = [
  'Ernakulam / Kochi',
  'Thiruvananthapuram',
  'Kozhikode',
  'Thrissur',
  'Kannur',
  'Malappuram',
  'Kollam',
  'Palakkad',
  'Alappuzha',
  'Kottayam',
  'Idukki',
  'Pathanamthitta',
  'Wayanad',
  'Kasaragod',
  'Gulf / NRI Remote',
];

export function LeadCaptureForm({
  defaultService = 'Website Development (From ₹999)',
  defaultDistrict = 'Ernakulam / Kochi',
  whatsappNumber = '919999999999',
  compact = false,
}: {
  defaultService?: string;
  defaultDistrict?: string;
  whatsappNumber?: string;
  compact?: boolean;
}) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    businessName: '',
    district: defaultDistrict,
    serviceInterest: defaultService,
    estimatedBudget: '₹999 – ₹2,999',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [submittedIst, setSubmittedIst] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await clientApi<{ success: boolean; submittedAtIst: string }>('/public/leads', {
        method: 'POST',
        body: JSON.stringify({
          ...form,
          source: 'website_form',
        }),
      });
      setSubmittedIst(res.submittedAtIst || 'Just now');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Try WhatsApp.');
    } finally {
      setLoading(false);
    }
  }

  if (submittedIst) {
    const waText = encodeURIComponent(
      `Hi Malayali.exe! I just submitted an inquiry (${form.serviceInterest} | Budget: ${
        form.estimatedBudget
      }) for ${form.businessName || form.name} in ${form.district}.`
    );
    return (
      <div className="clay-tint rounded-[26px] p-6 space-y-4">
        <div className="flex items-center gap-2.5 text-brand-olive">
          <CheckCircle2 className="h-6 w-6 shrink-0" />
          <h3 className="text-lg font-bold text-brand-ink">Request Logged</h3>
        </div>
        <p className="text-sm text-brand-slate">
          Received at <span className="font-mono font-semibold text-brand-ink">{submittedIst}</span>.
          We will respond shortly with a clear roadmap.
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href={`https://wa.me/${whatsappNumber}?text=${waText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="clay-lime clay-press inline-flex items-center gap-2 rounded-2xl px-5 py-2.5 text-xs font-extrabold"
          >
            <MessageCircle className="h-4 w-4" />
            Message on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmittedIst('');
              setForm({ ...form, name: '', phone: '', message: '' });
            }}
            className="clay-btn-secondary clay-press rounded-2xl px-4 py-2 text-xs font-semibold text-brand-ink"
          >
            Submit Another
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className={`grid gap-4 ${compact ? 'sm:grid-cols-2' : 'md:grid-cols-2'}`}>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-brand-slate mb-1.5">
            Your Name *
          </label>
          <input
            type="text"
            required
            placeholder="e.g., Arjun Nair"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="clay-input w-full rounded-2xl px-4 py-2.5 text-sm text-brand-ink focus:ring-2 focus:ring-brand-olive focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-brand-slate mb-1.5">
            WhatsApp Number *
          </label>
          <input
            type="tel"
            required
            placeholder="+91 98470 XXXXX"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="clay-input w-full rounded-2xl px-4 py-2.5 text-sm text-brand-ink focus:ring-2 focus:ring-brand-olive focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-brand-slate mb-1.5">
            Business Name
          </label>
          <input
            type="text"
            placeholder="e.g., Malabar Spice Pantry"
            value={form.businessName}
            onChange={(e) => setForm({ ...form, businessName: e.target.value })}
            className="clay-input w-full rounded-2xl px-4 py-2.5 text-sm text-brand-ink focus:ring-2 focus:ring-brand-olive focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-brand-slate mb-1.5">
            District / Location
          </label>
          <select
            value={form.district}
            onChange={(e) => setForm({ ...form, district: e.target.value })}
            className="clay-input w-full rounded-2xl px-4 py-2.5 text-sm text-brand-ink focus:ring-2 focus:ring-brand-olive focus:outline-none"
          >
            {KERALA_DISTRICTS.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-brand-slate mb-1.5">
            Required Service
          </label>
          <select
            value={form.serviceInterest}
            onChange={(e) => setForm({ ...form, serviceInterest: e.target.value })}
            className="clay-input w-full rounded-2xl px-4 py-2.5 text-sm text-brand-ink focus:ring-2 focus:ring-brand-olive focus:outline-none"
          >
            <option value="Website Development (From ₹999)">
              Website Development (Static ₹999 / Business ₹2,999)
            </option>
            <option value="E-commerce Development (From ₹4,999)">
              E-commerce Development (From ₹4,999)
            </option>
            <option value="Custom Web Software (From ₹9,999)">
              Custom Web Software (From ₹9,999)
            </option>
            <option value="CRM & Business Automation (From ₹9,999)">
              CRM &amp; Meta Automation (From ₹9,999)
            </option>
            <option value="SEO, AEO & GEO Optimization (From ₹2,999)">
              SEO, AEO &amp; GEO Visibility
            </option>
            <option value="UI/UX Design & Prototyping (From ₹1,499)">
              UI/UX Design (From ₹1,499)
            </option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-brand-slate mb-1.5">
            Estimated Budget (Hosting Separate)
          </label>
          <select
            value={form.estimatedBudget}
            onChange={(e) => setForm({ ...form, estimatedBudget: e.target.value })}
            className="clay-input w-full rounded-2xl px-4 py-2.5 text-sm text-brand-ink focus:ring-2 focus:ring-brand-olive focus:outline-none"
          >
            <option value="₹999 – ₹2,999">₹999 – ₹2,999 (Starter / Static)</option>
            <option value="₹2,999 – ₹4,999">₹2,999 – ₹4,999 (Business + CMS)</option>
            <option value="₹4,999 – ₹9,999">₹4,999 – ₹9,999 (E-commerce)</option>
            <option value="₹9,999 – ₹25,000+">₹9,999 – ₹25,000+ (Custom Software / CRM)</option>
            <option value="Discuss on WhatsApp">Not sure — Discuss on WhatsApp</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-brand-slate mb-1.5">
          Project Description
        </label>
        <textarea
          rows={compact ? 2 : 3}
          placeholder="Describe your business, pages or features needed, and timeline..."
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="clay-input w-full rounded-2xl px-4 py-2.5 text-sm text-brand-ink focus:ring-2 focus:ring-brand-olive focus:outline-none"
        />
      </div>

      {error && (
        <p className="rounded-2xl bg-red-50 border border-red-200 px-4 py-2.5 text-xs text-red-700">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="clay-lime clay-press w-full inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-extrabold disabled:opacity-60"
      >
        {loading ? <LogoSpinner size="xs" tone="light" /> : <Send className="h-4 w-4" />}
        {loading ? 'Sending...' : 'Send Project Brief'}
      </button>
    </form>
  );
}
