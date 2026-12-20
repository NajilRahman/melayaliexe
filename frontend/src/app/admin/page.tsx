'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Users,
  Share2,
  Clock,
  IndianRupee,
  FileCheck2,
  ArrowRight,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { clientApi } from '@/lib/api';
import { AdminShell } from '@/components/admin/AdminShell';
import { LeadItem } from '@/lib/types';

interface OverviewResponse {
  summary: {
    totalLeads: number;
    todayLeads: number;
    newUncontacted: number;
    metaLeadCount: number;
    wonDealsCount: number;
    totalRevenueInr: number;
    avgResponseMinutes: number | null;
    cmsCounts: {
      services: number;
      locations: number;
      posts: number;
      projects: number;
    };
    metaStatus: string;
    metaLastWebhookIst: string;
  };
  breakdowns: {
    bySource: Array<{ _id: string; count: number }>;
    byStatus: Array<{ _id: string; count: number }>;
    byDistrict: Array<{ _id: string; count: number }>;
  };
  recentLeads: LeadItem[];
}

export default function AdminOverviewPage() {
  const [data, setData] = useState<OverviewResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    clientApi<OverviewResponse>('/admin/analytics/overview')
      .then(setData)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const summary = data?.summary;

  return (
    <AdminShell
      title="Operations Overview"
      subtitle="Live leads pipeline, Meta Lead Ads status & Kerala SEO footprint"
      actions={
        <>
          <Link
            href="/admin/integrations/meta"
            className="clay-btn-secondary clay-press rounded-2xl px-4 py-2 text-xs font-bold text-brand-ink"
          >
            Meta Webhook Setup
          </Link>
          <Link
            href="/admin/leads"
            className="clay-lime clay-press rounded-2xl px-5 py-2 text-xs font-extrabold"
          >
            Open Lead Inbox →
          </Link>
        </>
      }
    >
      {loading ? (
        <div className="flex items-center gap-2 text-sm text-brand-slate py-10">
          <Loader2 className="h-4 w-4 animate-spin" /> Loading dashboard metrics...
        </div>
      ) : !summary ? (
        <p className="text-sm text-red-600">Could not load analytics.</p>
      ) : (
        <div className="space-y-8">
          {/* KPI Grid */}
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <div className="clay-card rounded-[28px] p-5">
              <div className="flex items-center justify-between text-xs font-mono text-brand-slate">
                <span>TOTAL LEADS</span>
                <Users className="h-4 w-4 text-brand-olive" />
              </div>
              <div className="mt-2 text-3xl font-extrabold">{summary.totalLeads}</div>
              <div className="mt-1 text-xs text-brand-olive font-semibold">
                {summary.todayLeads} received today • {summary.newUncontacted} waiting reply
              </div>
            </div>

            <div className="clay-card rounded-[28px] p-5">
              <div className="flex items-center justify-between text-xs font-mono text-brand-slate">
                <span>META AD LEADS</span>
                <Share2 className="h-4 w-4 text-brand-olive" />
              </div>
              <div className="mt-2 text-3xl font-extrabold">{summary.metaLeadCount}</div>
              <div className="mt-1 text-xs text-brand-slate">
                Sync Status:{' '}
                <span className="font-mono font-bold text-brand-olive">{summary.metaStatus}</span>
              </div>
            </div>

            <div className="clay-card rounded-[28px] p-5">
              <div className="flex items-center justify-between text-xs font-mono text-brand-slate">
                <span>SPEED TO LEAD</span>
                <Clock className="h-4 w-4 text-brand-olive" />
              </div>
              <div className="mt-2 text-3xl font-extrabold">
                {summary.avgResponseMinutes !== null ? `${summary.avgResponseMinutes}m` : '—'}
              </div>
              <div className="mt-1 text-xs text-brand-slate">
                Target &lt; 10 mins for Meta leads
              </div>
            </div>

            <div className="clay-obsidian rounded-[28px] text-white p-5">
              <div className="flex items-center justify-between text-xs font-mono text-neutral-400">
                <span>WON REVENUE</span>
                <IndianRupee className="h-4 w-4 text-brand-lime" />
              </div>
              <div className="mt-2 text-3xl font-extrabold text-brand-lime">
                ₹{summary.totalRevenueInr.toLocaleString('en-IN')}
              </div>
              <div className="mt-1 text-xs text-neutral-300">
                {summary.wonDealsCount} closed deals
              </div>
            </div>
          </div>

          {summary.newUncontacted > 0 && (
            <div className="clay-tint flex flex-wrap items-center justify-between gap-3 rounded-[24px] px-5 py-4">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-brand-ink">
                <AlertCircle className="h-4 w-4 text-brand-olive" />
                <span>
                  You have <strong>{summary.newUncontacted}</strong> uncontacted lead(s) waiting for
                  first reply.
                </span>
              </div>
              <Link
                href="/admin/leads?status=new"
                className="text-xs font-bold text-brand-olive hover:underline"
              >
                Reply via WhatsApp now →
              </Link>
            </div>
          )}

          {/* Breakdowns + CMS Health */}
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="clay-card rounded-[28px] p-5 space-y-3">
              <h2 className="text-sm font-mono uppercase font-bold text-brand-slate">
                Leads by Source
              </h2>
              <div className="space-y-2">
                {data?.breakdowns.bySource.map((s) => (
                  <div key={s._id} className="flex items-center justify-between text-sm">
                    <span className="font-mono text-xs bg-[#EEF2E8] px-2.5 py-0.5 rounded-lg text-brand-ink font-semibold">
                      {s._id}
                    </span>
                    <span className="font-bold">{s.count}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="clay-card rounded-[28px] p-5 space-y-3">
              <h2 className="text-sm font-mono uppercase font-bold text-brand-slate">
                Top Kerala Districts
              </h2>
              <div className="space-y-2">
                {data?.breakdowns.byDistrict.map((d) => (
                  <div key={d._id} className="flex items-center justify-between text-sm">
                    <span>{d._id}</span>
                    <span className="font-mono font-bold text-brand-olive">{d.count}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="clay-card rounded-[28px] p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-mono uppercase font-bold text-brand-slate">
                  Published SEO Footprint
                </h2>
                <FileCheck2 className="h-4 w-4 text-brand-olive" />
              </div>
              <div className="grid grid-cols-2 gap-2.5 text-xs">
                <div className="clay-stage rounded-2xl p-3">
                  <div className="text-lg font-extrabold">{summary.cmsCounts.services}</div>
                  <div className="text-brand-slate">Service Pages</div>
                </div>
                <div className="clay-stage rounded-2xl p-3">
                  <div className="text-lg font-extrabold">{summary.cmsCounts.locations}</div>
                  <div className="text-brand-slate">Kerala Districts</div>
                </div>
                <div className="clay-stage rounded-2xl p-3">
                  <div className="text-lg font-extrabold">{summary.cmsCounts.projects}</div>
                  <div className="text-brand-slate">Case Studies</div>
                </div>
                <div className="clay-stage rounded-2xl p-3">
                  <div className="text-lg font-extrabold">{summary.cmsCounts.posts}</div>
                  <div className="text-brand-slate">AEO Guides</div>
                </div>
              </div>
              <Link
                href="/admin/cms"
                className="inline-flex items-center gap-1 text-xs font-bold text-brand-olive hover:underline pt-1"
              >
                Manage Content &amp; Estimator <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Recent Leads w/ Exact Submission Timestamps */}
          <div className="clay-card rounded-[30px] overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-brand-border">
              <h2 className="font-bold text-sm">Latest Submissions (Exact IST Time)</h2>
              <Link href="/admin/leads" className="text-xs font-bold text-brand-olive hover:underline">
                View All Leads →
              </Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-brand-canvas border-b border-brand-border font-mono uppercase text-brand-slate">
                  <tr>
                    <th className="px-4 py-3">Lead</th>
                    <th className="px-4 py-3">Source / Meta Form</th>
                    <th className="px-4 py-3">District</th>
                    <th className="px-4 py-3">Submitted At (IST)</th>
                    <th className="px-4 py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-border">
                  {data?.recentLeads.map((lead) => (
                    <tr key={lead._id} className="hover:bg-brand-canvas/60">
                      <td className="px-4 py-3">
                        <div className="font-bold text-brand-ink">{lead.name}</div>
                        <div className="text-brand-slate font-mono">{lead.phone}</div>
                      </td>
                      <td className="px-4 py-3">
                        <span className="rounded-full bg-brand-tint px-2 py-0.5 font-mono font-semibold text-brand-olive">
                          {lead.source}
                        </span>
                        {lead.meta?.formName && (
                          <div className="text-[11px] text-brand-slate mt-0.5">
                            {lead.meta.formName}
                          </div>
                        )}
                      </td>
                      <td className="px-4 py-3">{lead.district || 'Kerala'}</td>
                      <td className="px-4 py-3 font-mono text-brand-ink">{lead.submittedAtIst}</td>
                      <td className="px-4 py-3">
                        <span className="rounded-full border border-brand-border px-2.5 py-0.5 font-semibold uppercase text-[10px]">
                          {lead.status.replace('_', ' ')}
                        </span>
                      </td>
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
