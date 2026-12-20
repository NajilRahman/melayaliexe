'use client';

import React, { useCallback, useEffect, useState } from 'react';
import {
  Plus,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  Trash2,
  Save,
  Loader2,
  X,
} from 'lucide-react';
import { clientApi } from '@/lib/api';
import { AdminShell } from '@/components/admin/AdminShell';
import { ImageUploadInput } from '@/components/admin/ImageUploadInput';
import {
  BlogPostItem,
  EstimatorConfigItem,
  FaqItem,
  LocationItem,
  ProcessStepItem,
  ProjectItem,
  SeoAuditResult,
  ServiceItem,
  SiteSettingsItem,
} from '@/lib/types';

type CmsTab =
  | 'services'
  | 'projects'
  | 'process'
  | 'home'
  | 'studio'
  | 'locations'
  | 'posts'
  | 'estimator'
  | 'redirects';

interface RedirectItem {
  _id: string;
  fromPath: string;
  toPath: string;
  statusCode: 301 | 302;
}

function LinesEditor({
  label,
  values,
  onChange,
}: {
  label: string;
  values: string[];
  onChange: (next: string[]) => void;
}) {
  return (
    <div>
      <label className="block font-semibold text-brand-slate mb-1">
        {label} (one per line)
      </label>
      <textarea
        rows={3}
        value={(values || []).join('\n')}
        onChange={(e) =>
          onChange(
            e.target.value
              .split('\n')
              .map((l) => l.trimStart())
              .filter((l, idx, arr) => l.trim() !== '' || idx === arr.length - 1)
          )
        }
        onBlur={(e) =>
          onChange(
            e.target.value
              .split('\n')
              .map((l) => l.trim())
              .filter(Boolean)
          )
        }
        className="w-full rounded-xl border border-brand-border px-3 py-2 font-mono text-[11px]"
      />
    </div>
  );
}

function FaqListEditor({
  faqs,
  onChange,
}: {
  faqs: FaqItem[];
  onChange: (next: FaqItem[]) => void;
}) {
  return (
    <div className="space-y-2.5 border border-brand-border rounded-2xl p-4 bg-brand-canvas">
      <div className="flex items-center justify-between">
        <span className="font-mono font-bold uppercase text-brand-olive text-[11px]">
          FAQs (AEO Schema)
        </span>
        <button
          type="button"
          onClick={() => onChange([...(faqs || []), { question: '', answer: '' }])}
          className="inline-flex items-center gap-1 text-[11px] font-bold text-brand-olive"
        >
          <Plus className="h-3.5 w-3.5" /> Add FAQ
        </button>
      </div>
      {(faqs || []).map((faq, idx) => (
        <div key={idx} className="rounded-xl border border-brand-border bg-white p-3 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <input
              type="text"
              placeholder="Question"
              value={faq.question}
              onChange={(e) => {
                const updated = [...faqs];
                updated[idx] = { ...faq, question: e.target.value };
                onChange(updated);
              }}
              className="flex-1 rounded-lg border border-brand-border px-2.5 py-1.5 font-semibold"
            />
            <button
              type="button"
              onClick={() => onChange(faqs.filter((_, i) => i !== idx))}
              className="text-red-500 p-1"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
          <textarea
            rows={2}
            placeholder="Answer"
            value={faq.answer}
            onChange={(e) => {
              const updated = [...faqs];
              updated[idx] = { ...faq, answer: e.target.value };
              onChange(updated);
            }}
            className="w-full rounded-lg border border-brand-border px-2.5 py-1.5"
          />
        </div>
      ))}
    </div>
  );
}

export default function AdminCmsPage() {
  const [tab, setTab] = useState<CmsTab>('services');
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [locations, setLocations] = useState<LocationItem[]>([]);
  const [posts, setPosts] = useState<BlogPostItem[]>([]);
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [processSteps, setProcessSteps] = useState<ProcessStepItem[]>([]);
  const [siteSettings, setSiteSettings] = useState<SiteSettingsItem | null>(null);
  const [redirects, setRedirects] = useState<RedirectItem[]>([]);
  const [estimator, setEstimator] = useState<EstimatorConfigItem | null>(null);

  const [loading, setLoading] = useState(true);
  const [statusMsg, setStatusMsg] = useState('');
  const [editingItem, setEditingItem] = useState<Record<string, unknown> | null>(null);
  const [audit, setAudit] = useState<SeoAuditResult | null>(null);
  const [saving, setSaving] = useState(false);

  const [newRedirect, setNewRedirect] = useState({
    fromPath: '/old-page',
    toPath: '/',
    statusCode: 301 as 301 | 302,
  });

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const [s, l, p, pr, rd, est, ps, st] = await Promise.all([
        clientApi<{ items: ServiceItem[] }>('/admin/cms/services'),
        clientApi<{ items: LocationItem[] }>('/admin/cms/locations'),
        clientApi<{ items: BlogPostItem[] }>('/admin/cms/posts'),
        clientApi<{ items: ProjectItem[] }>('/admin/cms/projects'),
        clientApi<{ items: RedirectItem[] }>('/admin/cms/redirects'),
        clientApi<{ config: EstimatorConfigItem }>('/admin/cms/estimator'),
        clientApi<{ items: ProcessStepItem[] }>('/admin/cms/process'),
        clientApi<{ settings: SiteSettingsItem }>('/admin/cms/settings'),
      ]);
      setServices(s.items || []);
      setLocations(l.items || []);
      setPosts(p.items || []);
      setProjects(pr.items || []);
      setRedirects(rd.items || []);
      setEstimator(est.config || null);
      setProcessSteps(ps.items || []);
      setSiteSettings(st.settings || null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadAll();
  }, [loadAll]);

  async function runAuditPreview(draft: Record<string, unknown>) {
    try {
      const res = await clientApi<{ audit: SeoAuditResult }>('/admin/cms/seo-audit', {
        method: 'POST',
        body: JSON.stringify(draft),
      });
      setAudit(res.audit);
    } catch {
      // ignore
    }
  }

  function openEditor(item: Record<string, unknown>) {
    setEditingItem({ ...item });
    if (tab !== 'projects' && tab !== 'process' && tab !== 'redirects' && tab !== 'estimator') {
      void runAuditPreview(item);
    } else {
      setAudit(null);
    }
  }

  function createBlankForTab() {
    if (tab === 'services') {
      openEditor({
        slug: 'new-service-kerala',
        title: 'New Service Package',
        malayalamTitle: '',
        tierTag: 'Custom.exe',
        serviceType: 'discipline',
        startingPriceInr: 2999,
        priceLabel: 'Starting ₹2,999',
        deliveryDays: '3–5 Days',
        displayOrder: services.length + 1,
        shortTagline: 'Fast digital solution for Kerala businesses. Hosting & domain separate.',
        answerFirstSummary: '',
        body: '',
        whatWeBuild: ['Responsive Next.js frontend'],
        features: ['Mobile-first design', 'WhatsApp CTA'],
        deliverables: ['Live responsive build'],
        technologies: ['Next.js', 'TypeScript', 'MongoDB'],
        idealFor: ['Kerala SMBs'],
        relatedProjectSlugs: [],
        keywords: ['website design Kerala'],
        faqs: [{ question: 'Are hosting and domain separate?', answer: 'Yes, billed at actuals.' }],
        metaTitle: 'New Service | Malayali.exe',
        metaDescription: 'Fast website & software solutions in Kerala by Malayali.exe.',
        status: 'published',
      });
    } else if (tab === 'locations') {
      openEditor({
        slug: 'edappally',
        city: 'Edappally',
        district: 'Ernakulam',
        malayalamName: 'എടപ്പള്ളി',
        heroTitle: 'Website & Software Development in Edappally',
        heroSubtitle: 'Static sites from ₹999, business sites from ₹2,999. Hosting & domain separate.',
        answerFirstSummary: '',
        localInsight: 'High-growth retail and commercial corridor in Kochi.',
        body: '',
        topIndustries: ['Retail', 'Clinics'],
        nearbyHubs: ['Lulu Mall Hub', 'Palarivattom'],
        keywords: ['web design edappally'],
        faqs: [{ question: 'Do you serve Edappally?', answer: 'Yes!' }],
        metaTitle: 'Web Design in Edappally, Kochi | Malayali.exe',
        metaDescription: 'Fast websites and software in Edappally starting ₹999.',
        status: 'published',
      });
    } else if (tab === 'posts') {
      openEditor({
        slug: 'new-kerala-seo-guide',
        title: 'New Kerala Digital Guide',
        category: 'SEO • AEO • GEO',
        coverImage: '/images/studio-desk.jpg',
        readingTimeMinutes: 4,
        answerFirstSummary: '',
        body: '',
        keywords: ['Kerala business website'],
        faqs: [{ question: 'How to start?', answer: 'Send a brief on WhatsApp.' }],
        metaTitle: 'Kerala Guide | Malayali.exe',
        metaDescription: 'Practical guide for Kerala businesses.',
        status: 'published',
      });
    } else if (tab === 'projects') {
      openEditor({
        slug: 'new-case-study',
        title: 'New Concept Showcase',
        clientName: 'Studio Showcase',
        district: 'Kochi, Ernakulam',
        industry: 'Hospitality & Retail',
        category: 'Websites',
        projectKind: 'concept',
        tierTag: 'Business.exe',
        summary: 'Concise summary of the project.',
        heroImage: '/images/concept-cafe.jpg',
        desktopPreviewImage: '/images/concept-cafe.jpg',
        mobilePreviewImage: '/images/concept-cafe.jpg',
        objectives: ['Fast 4G mobile load', 'Clear WhatsApp conversion'],
        challenge: 'Describe the core user/business problem.',
        designApproach: 'Clean Plus Jakarta Sans typography & minimal layout.',
        developmentApproach: 'Next.js App Router + Express MVC + MongoDB.',
        solution: 'Summary of implementation.',
        outcomeMetric: '1–3 Day Launch Blueprint',
        actualOutcomes: [],
        techStack: ['Next.js', 'Express', 'MongoDB'],
        liveUrl: '',
        featured: true,
        status: 'published',
      });
    } else if (tab === 'process') {
      const nextNum = String(processSteps.length + 1).padStart(2, '0');
      openEditor({
        stepNumber: nextNum,
        title: 'New Execution Step',
        duration: 'Same Day',
        summary: 'Describe what happens in this project stage.',
        deliverable: 'Clear client deliverable.',
        displayOrder: processSteps.length + 1,
        status: 'published',
      });
    }
  }

  async function handleSaveEditor(e: React.FormEvent) {
    e.preventDefault();
    if (!editingItem) return;
    setSaving(true);
    try {
      const id = editingItem._id as string | undefined;
      const endpointMap: Record<string, string> = {
        services: '/admin/cms/services',
        locations: '/admin/cms/locations',
        posts: '/admin/cms/posts',
        projects: '/admin/cms/projects',
        process: '/admin/cms/process',
      };
      const base = endpointMap[tab];
      await clientApi(id ? `${base}/${id}` : base, {
        method: id ? 'PUT' : 'POST',
        body: JSON.stringify(editingItem),
      });
      setEditingItem(null);
      setStatusMsg('Saved & refreshed live Next.js pages.');
      await loadAll();
    } catch (err) {
      setStatusMsg(err instanceof Error ? err.message : 'Save failed');
    } finally {
      setSaving(false);
    }
  }

  async function handleSaveSiteSection(e: React.FormEvent, label: string) {
    e.preventDefault();
    if (!siteSettings) return;
    setSaving(true);
    setStatusMsg('');
    try {
      await clientApi('/admin/cms/settings', {
        method: 'PUT',
        body: JSON.stringify({
          homeContent: siteSettings.homeContent,
          studioContent: siteSettings.studioContent,
          processContent: siteSettings.processContent,
        }),
      });
      setStatusMsg(`${label} saved and published live!`);
      await loadAll();
    } catch (err) {
      setStatusMsg(err instanceof Error ? err.message : 'Save failed');
    } finally {
      setSaving(false);
    }
  }

  async function handleSaveEstimator(e: React.FormEvent) {
    e.preventDefault();
    if (!estimator) return;
    setSaving(true);
    try {
      await clientApi('/admin/cms/estimator', {
        method: 'PUT',
        body: JSON.stringify(estimator),
      });
      setStatusMsg('Estimator packages, scales, and modules updated live!');
      await loadAll();
    } catch (err) {
      setStatusMsg(err instanceof Error ? err.message : 'Save estimator failed');
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm('Delete this CMS item?')) return;
    await clientApi(`/admin/cms/${tab}/${id}`, { method: 'DELETE' });
    if (editingItem?._id === id) setEditingItem(null);
    await loadAll();
  }

  async function handleRevalidateSite() {
    const res = await clientApi<{ message: string }>('/admin/cms/revalidate', {
      method: 'POST',
    });
    setStatusMsg(res.message);
  }

  async function handleCreateRedirect(e: React.FormEvent) {
    e.preventDefault();
    await clientApi('/admin/cms/redirects', {
      method: 'POST',
      body: JSON.stringify(newRedirect),
    });
    setNewRedirect({ fromPath: '', toPath: '/', statusCode: 301 });
    await loadAll();
  }

  return (
    <AdminShell
      title="Full CMS & Estimator Control"
      subtitle="Full CRUD over Services, Portfolio, Kerala Districts, Guides, Estimator & Redirects"
      actions={
        <>
          <button
            type="button"
            onClick={() => void handleRevalidateSite()}
            className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-white px-3.5 py-2 text-xs font-bold hover:border-brand-olive"
          >
            <RefreshCw className="h-3.5 w-3.5" /> Refresh Cache
          </button>
          {tab !== 'redirects' && tab !== 'estimator' && tab !== 'home' && tab !== 'studio' && (
            <button
              type="button"
              onClick={createBlankForTab}
              className="clay-lime clay-press inline-flex items-center gap-1.5 rounded-2xl px-4 py-2 text-xs font-extrabold"
            >
              <Plus className="h-3.5 w-3.5" /> New Entry
            </button>
          )}
        </>
      }
    >
      {statusMsg && (
        <div className="mb-5 rounded-2xl border border-brand-olive/30 bg-brand-tint/60 px-4 py-3 text-xs font-semibold text-brand-ink">
          {statusMsg}
        </div>
      )}

      <div className="flex flex-wrap gap-2 mb-6">
        {(
          [
            { id: 'services', label: `Services (${services.length})` },
            { id: 'projects', label: `Work / Portfolio (${projects.length})` },
            { id: 'process', label: `Process (${processSteps.length})` },
            { id: 'home', label: 'Home & Spatial Cards' },
            { id: 'studio', label: 'About Studio Page' },
            { id: 'locations', label: `Kerala Districts (${locations.length})` },
            { id: 'posts', label: `Guides (${posts.length})` },
            { id: 'estimator', label: 'Estimator' },
            { id: 'redirects', label: `301 Redirects (${redirects.length})` },
          ] as Array<{ id: CmsTab; label: string }>
        ).map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => {
              setTab(t.id);
              setEditingItem(null);
            }}
            className={`rounded-full px-4 py-2 text-xs font-bold transition-colors ${
              tab === t.id
                ? 'bg-brand-void text-brand-lime'
                : 'bg-white border border-brand-border text-brand-ink hover:border-brand-olive'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex items-center gap-2 text-sm text-brand-slate py-10">
          <Loader2 className="h-4 w-4 animate-spin" /> Loading CMS records...
        </div>
      ) : tab === 'estimator' && estimator ? (
        <form onSubmit={handleSaveEstimator} className="space-y-6 text-xs">
          <div className="clay-card rounded-[28px] p-6 space-y-4">
            <h2 className="text-base font-extrabold">General Estimator Copy &amp; Express Fee</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block font-semibold text-brand-slate mb-1">Headline</label>
                <input
                  type="text"
                  value={estimator.headline}
                  onChange={(e) => setEstimator({ ...estimator, headline: e.target.value })}
                  className="w-full rounded-xl border border-brand-border px-3 py-2"
                />
              </div>
              <div>
                <label className="block font-semibold text-brand-slate mb-1">
                  Express Priority Fee (INR)
                </label>
                <input
                  type="number"
                  value={estimator.expressMultiplierFee}
                  onChange={(e) =>
                    setEstimator({ ...estimator, expressMultiplierFee: Number(e.target.value) || 0 })
                  }
                  className="w-full rounded-xl border border-brand-border px-3 py-2 font-mono"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block font-semibold text-brand-slate mb-1">
                  Hosting &amp; Domain Disclaimer
                </label>
                <input
                  type="text"
                  value={estimator.hostingDisclaimer}
                  onChange={(e) =>
                    setEstimator({ ...estimator, hostingDisclaimer: e.target.value })
                  }
                  className="w-full rounded-xl border border-brand-border px-3 py-2"
                />
              </div>
            </div>
          </div>

          {/* Tiers CRUD */}
          <div className="clay-card rounded-[28px] p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-extrabold">Base Packages</h2>
              <button
                type="button"
                onClick={() =>
                  setEstimator({
                    ...estimator,
                    tiers: [
                      ...estimator.tiers,
                      {
                        id: `tier_${Date.now()}`,
                        label: 'New.exe',
                        sub: 'Description',
                        basePrice: 1999,
                        maxPrice: 3999,
                        minDays: 2,
                        maxDays: 5,
                        timelineLabel: '2–5 Days',
                        active: true,
                      },
                    ],
                  })
                }
                className="inline-flex items-center gap-1 rounded-full bg-brand-tint px-3 py-1.5 font-bold text-brand-olive"
              >
                <Plus className="h-3.5 w-3.5" /> Add Tier
              </button>
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              {estimator.tiers.map((tier, idx) => (
                <div
                  key={tier.id + idx}
                  className="rounded-2xl border border-brand-border bg-brand-canvas p-4 space-y-2.5"
                >
                  <div className="flex items-center justify-between">
                    <label className="inline-flex items-center gap-2 font-bold">
                      <input
                        type="checkbox"
                        checked={tier.active}
                        onChange={(e) => {
                          const next = [...estimator.tiers];
                          next[idx] = { ...tier, active: e.target.checked };
                          setEstimator({ ...estimator, tiers: next });
                        }}
                      />
                      Active
                    </label>
                    <button
                      type="button"
                      onClick={() =>
                        setEstimator({
                          ...estimator,
                          tiers: estimator.tiers.filter((_, i) => i !== idx),
                        })
                      }
                      className="text-red-500"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={tier.label}
                      placeholder="Label"
                      onChange={(e) => {
                        const next = [...estimator.tiers];
                        next[idx] = { ...tier, label: e.target.value };
                        setEstimator({ ...estimator, tiers: next });
                      }}
                      className="rounded-lg border border-brand-border bg-white px-2.5 py-1.5 font-bold"
                    />
                    <input
                      type="text"
                      value={tier.timelineLabel}
                      placeholder="Timeline (1–3 Days)"
                      onChange={(e) => {
                        const next = [...estimator.tiers];
                        next[idx] = { ...tier, timelineLabel: e.target.value };
                        setEstimator({ ...estimator, tiers: next });
                      }}
                      className="rounded-lg border border-brand-border bg-white px-2.5 py-1.5 font-mono"
                    />
                    <input
                      type="number"
                      value={tier.basePrice}
                      placeholder="Min INR"
                      onChange={(e) => {
                        const next = [...estimator.tiers];
                        next[idx] = { ...tier, basePrice: Number(e.target.value) || 0 };
                        setEstimator({ ...estimator, tiers: next });
                      }}
                      className="rounded-lg border border-brand-border bg-white px-2.5 py-1.5 font-mono"
                    />
                    <input
                      type="number"
                      value={tier.maxPrice}
                      placeholder="Max INR"
                      onChange={(e) => {
                        const next = [...estimator.tiers];
                        next[idx] = { ...tier, maxPrice: Number(e.target.value) || 0 };
                        setEstimator({ ...estimator, tiers: next });
                      }}
                      className="rounded-lg border border-brand-border bg-white px-2.5 py-1.5 font-mono"
                    />
                  </div>
                  <input
                    type="text"
                    value={tier.sub}
                    placeholder="Subtitle"
                    onChange={(e) => {
                      const next = [...estimator.tiers];
                      next[idx] = { ...tier, sub: e.target.value };
                      setEstimator({ ...estimator, tiers: next });
                    }}
                    className="w-full rounded-lg border border-brand-border bg-white px-2.5 py-1.5"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Page Scales CRUD */}
          <div className="clay-card rounded-[28px] p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-extrabold">Page Scope / Scale Options</h2>
              <button
                type="button"
                onClick={() =>
                  setEstimator({
                    ...estimator,
                    scales: [
                      ...(estimator.scales || []),
                      {
                        id: `scale_${Date.now()}`,
                        label: 'Custom Scope',
                        pagesNote: 'Description',
                        extraPrice: 500,
                        extraDays: 1,
                      },
                    ],
                  })
                }
                className="inline-flex items-center gap-1 rounded-full bg-brand-tint px-3 py-1.5 font-bold text-brand-olive"
              >
                <Plus className="h-3.5 w-3.5" /> Add Scale
              </button>
            </div>
            <div className="grid gap-3 md:grid-cols-3">
              {(estimator.scales || []).map((sc, idx) => (
                <div
                  key={sc.id + idx}
                  className="rounded-2xl border border-brand-border bg-brand-canvas p-4 space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono font-bold text-brand-olive">{sc.label}</span>
                    <button
                      type="button"
                      onClick={() =>
                        setEstimator({
                          ...estimator,
                          scales: estimator.scales.filter((_, i) => i !== idx),
                        })
                      }
                      className="text-red-500"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <input
                    type="text"
                    value={sc.label}
                    onChange={(e) => {
                      const next = [...estimator.scales];
                      next[idx] = { ...sc, label: e.target.value };
                      setEstimator({ ...estimator, scales: next });
                    }}
                    className="w-full rounded-lg border border-brand-border bg-white px-2.5 py-1.5 font-semibold"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="number"
                      value={sc.extraPrice}
                      placeholder="+INR"
                      onChange={(e) => {
                        const next = [...estimator.scales];
                        next[idx] = { ...sc, extraPrice: Number(e.target.value) || 0 };
                        setEstimator({ ...estimator, scales: next });
                      }}
                      className="rounded-lg border border-brand-border bg-white px-2.5 py-1.5 font-mono"
                    />
                    <input
                      type="number"
                      value={sc.extraDays}
                      placeholder="+Days"
                      onChange={(e) => {
                        const next = [...estimator.scales];
                        next[idx] = { ...sc, extraDays: Number(e.target.value) || 0 };
                        setEstimator({ ...estimator, scales: next });
                      }}
                      className="rounded-lg border border-brand-border bg-white px-2.5 py-1.5 font-mono"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Addons CRUD */}
          <div className="clay-card rounded-[28px] p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-extrabold">Optional Feature Modules</h2>
              <button
                type="button"
                onClick={() =>
                  setEstimator({
                    ...estimator,
                    addons: [
                      ...estimator.addons,
                      {
                        id: `mod_${Date.now()}`,
                        label: 'New Feature Module',
                        category: 'Feature',
                        description: 'Short description',
                        price: 499,
                        extraDays: 1,
                        active: true,
                      },
                    ],
                  })
                }
                className="inline-flex items-center gap-1 rounded-full bg-brand-tint px-3 py-1.5 font-bold text-brand-olive"
              >
                <Plus className="h-3.5 w-3.5" /> Add Module
              </button>
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              {estimator.addons.map((addon, idx) => (
                <div
                  key={addon.id + idx}
                  className="rounded-2xl border border-brand-border bg-brand-canvas p-4 space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <label className="inline-flex items-center gap-2 font-bold">
                      <input
                        type="checkbox"
                        checked={addon.active}
                        onChange={(e) => {
                          const next = [...estimator.addons];
                          next[idx] = { ...addon, active: e.target.checked };
                          setEstimator({ ...estimator, addons: next });
                        }}
                      />
                      Active
                    </label>
                    <button
                      type="button"
                      onClick={() =>
                        setEstimator({
                          ...estimator,
                          addons: estimator.addons.filter((_, i) => i !== idx),
                        })
                      }
                      className="text-red-500"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <input
                      type="text"
                      value={addon.label}
                      placeholder="Module Name"
                      onChange={(e) => {
                        const next = [...estimator.addons];
                        next[idx] = { ...addon, label: e.target.value };
                        setEstimator({ ...estimator, addons: next });
                      }}
                      className="col-span-2 rounded-lg border border-brand-border bg-white px-2.5 py-1.5 font-semibold"
                    />
                    <input
                      type="number"
                      value={addon.price}
                      placeholder="Price INR"
                      onChange={(e) => {
                        const next = [...estimator.addons];
                        next[idx] = { ...addon, price: Number(e.target.value) || 0 };
                        setEstimator({ ...estimator, addons: next });
                      }}
                      className="rounded-lg border border-brand-border bg-white px-2.5 py-1.5 font-mono"
                    />
                  </div>
                  <input
                    type="text"
                    value={addon.description}
                    placeholder="Short description"
                    onChange={(e) => {
                      const next = [...estimator.addons];
                      next[idx] = { ...addon, description: e.target.value };
                      setEstimator({ ...estimator, addons: next });
                    }}
                    className="w-full rounded-lg border border-brand-border bg-white px-2.5 py-1.5"
                  />
                </div>
              ))}
            </div>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-full bg-brand-void px-7 py-3 font-bold text-brand-lime"
          >
            <Save className="h-4 w-4" />
            {saving ? 'Saving Estimator...' : 'Save Estimator Configuration'}
          </button>
        </form>
      ) : tab === 'home' && siteSettings?.homeContent ? (
        <form
          onSubmit={(e) => void handleSaveSiteSection(e, 'Homepage Content & Spatial Cards')}
          className="space-y-6 text-xs"
        >
          <div className="clay-card rounded-[28px] p-6 space-y-4">
            <h2 className="text-base font-extrabold">Homepage Section Headings &amp; Visuals</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block font-semibold text-brand-slate mb-1">Pricing Eyebrow</label>
                <input
                  type="text"
                  value={siteSettings.homeContent.pricingEyebrow}
                  onChange={(e) =>
                    setSiteSettings({
                      ...siteSettings,
                      homeContent: { ...siteSettings.homeContent!, pricingEyebrow: e.target.value },
                    })
                  }
                  className="w-full rounded-xl border border-brand-border px-3 py-2 font-mono"
                />
              </div>
              <div>
                <label className="block font-semibold text-brand-slate mb-1">Pricing Headline</label>
                <input
                  type="text"
                  value={siteSettings.homeContent.pricingHeadline}
                  onChange={(e) =>
                    setSiteSettings({
                      ...siteSettings,
                      homeContent: { ...siteSettings.homeContent!, pricingHeadline: e.target.value },
                    })
                  }
                  className="w-full rounded-xl border border-brand-border px-3 py-2"
                />
              </div>
              <div>
                <label className="block font-semibold text-brand-slate mb-1">Selected Work Headline</label>
                <input
                  type="text"
                  value={siteSettings.homeContent.workHeadline}
                  onChange={(e) =>
                    setSiteSettings({
                      ...siteSettings,
                      homeContent: { ...siteSettings.homeContent!, workHeadline: e.target.value },
                    })
                  }
                  className="w-full rounded-xl border border-brand-border px-3 py-2"
                />
              </div>
              <div>
                <label className="block font-semibold text-brand-slate mb-1">Capabilities Headline</label>
                <input
                  type="text"
                  value={siteSettings.homeContent.capabilitiesHeadline}
                  onChange={(e) =>
                    setSiteSettings({
                      ...siteSettings,
                      homeContent: {
                        ...siteSettings.homeContent!,
                        capabilitiesHeadline: e.target.value,
                      },
                    })
                  }
                  className="w-full rounded-xl border border-brand-border px-3 py-2"
                />
              </div>
              <div>
                <label className="block font-semibold text-brand-slate mb-1">Kerala Map Headline</label>
                <input
                  type="text"
                  value={siteSettings.homeContent.keralaHeadline}
                  onChange={(e) =>
                    setSiteSettings({
                      ...siteSettings,
                      homeContent: { ...siteSettings.homeContent!, keralaHeadline: e.target.value },
                    })
                  }
                  className="w-full rounded-xl border border-brand-border px-3 py-2"
                />
              </div>
              <div>
                <label className="block font-semibold text-brand-slate mb-1">Final Brief Headline</label>
                <input
                  type="text"
                  value={siteSettings.homeContent.ctaHeadline}
                  onChange={(e) =>
                    setSiteSettings({
                      ...siteSettings,
                      homeContent: { ...siteSettings.homeContent!, ctaHeadline: e.target.value },
                    })
                  }
                  className="w-full rounded-xl border border-brand-border px-3 py-2"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 pt-2 border-t border-brand-border">
              <ImageUploadInput
                label="Kerala 14-District Clay Map Visual"
                value={siteSettings.homeContent.keralaMapImage}
                onChange={(url) =>
                  setSiteSettings({
                    ...siteSettings,
                    homeContent: { ...siteSettings.homeContent!, keralaMapImage: url },
                  })
                }
              />
              <ImageUploadInput
                label="Homepage Studio Card Image"
                value={siteSettings.homeContent.studioCardImage}
                onChange={(url) =>
                  setSiteSettings({
                    ...siteSettings,
                    homeContent: { ...siteSettings.homeContent!, studioCardImage: url },
                  })
                }
              />
              <div>
                <label className="block font-semibold text-brand-slate mb-1">Studio Card Title</label>
                <input
                  type="text"
                  value={siteSettings.homeContent.studioCardTitle}
                  onChange={(e) =>
                    setSiteSettings({
                      ...siteSettings,
                      homeContent: { ...siteSettings.homeContent!, studioCardTitle: e.target.value },
                    })
                  }
                  className="w-full rounded-xl border border-brand-border px-3 py-2"
                />
              </div>
              <div>
                <label className="block font-semibold text-brand-slate mb-1">Studio Card Copy</label>
                <input
                  type="text"
                  value={siteSettings.homeContent.studioCardBody}
                  onChange={(e) =>
                    setSiteSettings({
                      ...siteSettings,
                      homeContent: { ...siteSettings.homeContent!, studioCardBody: e.target.value },
                    })
                  }
                  className="w-full rounded-xl border border-brand-border px-3 py-2"
                />
              </div>
            </div>
          </div>

          <div className="clay-card rounded-[28px] p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-extrabold">Spatial Build Journey Cards (Scroll Section)</h2>
              <button
                type="button"
                onClick={() =>
                  setSiteSettings({
                    ...siteSettings,
                    homeContent: {
                      ...siteSettings.homeContent!,
                      spatialCards: [
                        ...(siteSettings.homeContent!.spatialCards || []),
                        {
                          step: `0${(siteSettings.homeContent!.spatialCards || []).length + 1}`,
                          title: 'New Stage',
                          desc: 'Short step summary.',
                          rate: 'Custom',
                          image: '/images/studio-desk.jpg',
                          href: '/contact',
                        },
                      ],
                    },
                  })
                }
                className="inline-flex items-center gap-1 rounded-full bg-brand-tint px-3 py-1 font-bold text-brand-olive"
              >
                <Plus className="h-3.5 w-3.5" /> Add Card
              </button>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block font-semibold text-brand-slate mb-1">Journey Headline</label>
                <input
                  type="text"
                  value={siteSettings.homeContent.spatialHeadline}
                  onChange={(e) =>
                    setSiteSettings({
                      ...siteSettings,
                      homeContent: { ...siteSettings.homeContent!, spatialHeadline: e.target.value },
                    })
                  }
                  className="w-full rounded-xl border border-brand-border px-3 py-2"
                />
              </div>
              <div>
                <label className="block font-semibold text-brand-slate mb-1">Journey Subtitle</label>
                <input
                  type="text"
                  value={siteSettings.homeContent.spatialSubtitle}
                  onChange={(e) =>
                    setSiteSettings({
                      ...siteSettings,
                      homeContent: { ...siteSettings.homeContent!, spatialSubtitle: e.target.value },
                    })
                  }
                  className="w-full rounded-xl border border-brand-border px-3 py-2"
                />
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {(siteSettings.homeContent.spatialCards || []).map((card, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-brand-border bg-brand-canvas p-4 space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono font-bold text-brand-olive">Card {card.step}</span>
                    <button
                      type="button"
                      onClick={() =>
                        setSiteSettings({
                          ...siteSettings,
                          homeContent: {
                            ...siteSettings.homeContent!,
                            spatialCards: siteSettings.homeContent!.spatialCards.filter(
                              (_, i) => i !== idx
                            ),
                          },
                        })
                      }
                      className="text-red-500"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      placeholder="Step (01)"
                      value={card.step}
                      onChange={(e) => {
                        const next = [...siteSettings.homeContent!.spatialCards];
                        next[idx] = { ...card, step: e.target.value };
                        setSiteSettings({
                          ...siteSettings,
                          homeContent: { ...siteSettings.homeContent!, spatialCards: next },
                        });
                      }}
                      className="rounded-lg border border-brand-border bg-white px-2.5 py-1.5 font-mono"
                    />
                    <input
                      type="text"
                      placeholder="Rate tag"
                      value={card.rate}
                      onChange={(e) => {
                        const next = [...siteSettings.homeContent!.spatialCards];
                        next[idx] = { ...card, rate: e.target.value };
                        setSiteSettings({
                          ...siteSettings,
                          homeContent: { ...siteSettings.homeContent!, spatialCards: next },
                        });
                      }}
                      className="rounded-lg border border-brand-border bg-white px-2.5 py-1.5 font-mono"
                    />
                  </div>
                  <input
                    type="text"
                    placeholder="Title"
                    value={card.title}
                    onChange={(e) => {
                      const next = [...siteSettings.homeContent!.spatialCards];
                      next[idx] = { ...card, title: e.target.value };
                      setSiteSettings({
                        ...siteSettings,
                        homeContent: { ...siteSettings.homeContent!, spatialCards: next },
                      });
                    }}
                    className="w-full rounded-lg border border-brand-border bg-white px-2.5 py-1.5 font-bold"
                  />
                  <input
                    type="text"
                    placeholder="Short description"
                    value={card.desc}
                    onChange={(e) => {
                      const next = [...siteSettings.homeContent!.spatialCards];
                      next[idx] = { ...card, desc: e.target.value };
                      setSiteSettings({
                        ...siteSettings,
                        homeContent: { ...siteSettings.homeContent!, spatialCards: next },
                      });
                    }}
                    className="w-full rounded-lg border border-brand-border bg-white px-2.5 py-1.5"
                  />
                  <input
                    type="text"
                    placeholder="Link path (e.g. /process)"
                    value={card.href}
                    onChange={(e) => {
                      const next = [...siteSettings.homeContent!.spatialCards];
                      next[idx] = { ...card, href: e.target.value };
                      setSiteSettings({
                        ...siteSettings,
                        homeContent: { ...siteSettings.homeContent!, spatialCards: next },
                      });
                    }}
                    className="w-full rounded-lg border border-brand-border bg-white px-2.5 py-1.5 font-mono"
                  />
                  <ImageUploadInput
                    label="Card Diorama Image"
                    value={card.image}
                    onChange={(url) => {
                      const next = [...siteSettings.homeContent!.spatialCards];
                      next[idx] = { ...card, image: url };
                      setSiteSettings({
                        ...siteSettings,
                        homeContent: { ...siteSettings.homeContent!, spatialCards: next },
                      });
                    }}
                  />
                </div>
              ))}
            </div>
          </div>

          <FaqListEditor
            faqs={siteSettings.homeContent.homeFaqs || []}
            onChange={(next) =>
              setSiteSettings({
                ...siteSettings,
                homeContent: { ...siteSettings.homeContent!, homeFaqs: next },
              })
            }
          />

          <button
            type="submit"
            disabled={saving}
            className="clay-lime clay-press inline-flex items-center gap-2 rounded-2xl px-7 py-3 font-extrabold"
          >
            <Save className="h-4 w-4" />
            {saving ? 'Saving Homepage...' : 'Save Homepage & Spatial Content'}
          </button>
        </form>
      ) : tab === 'studio' && siteSettings?.studioContent ? (
        <form
          onSubmit={(e) => void handleSaveSiteSection(e, 'About Studio Content')}
          className="space-y-6 text-xs"
        >
          <div className="clay-card rounded-[28px] p-6 space-y-4">
            <h2 className="text-base font-extrabold">Studio Hero &amp; Story (/studio)</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block font-semibold text-brand-slate mb-1">Hero Eyebrow</label>
                <input
                  type="text"
                  value={siteSettings.studioContent.heroEyebrow}
                  onChange={(e) =>
                    setSiteSettings({
                      ...siteSettings,
                      studioContent: { ...siteSettings.studioContent!, heroEyebrow: e.target.value },
                    })
                  }
                  className="w-full rounded-xl border border-brand-border px-3 py-2 font-mono"
                />
              </div>
              <div>
                <label className="block font-semibold text-brand-slate mb-1">Story Title</label>
                <input
                  type="text"
                  value={siteSettings.studioContent.storyTitle}
                  onChange={(e) =>
                    setSiteSettings({
                      ...siteSettings,
                      studioContent: { ...siteSettings.studioContent!, storyTitle: e.target.value },
                    })
                  }
                  className="w-full rounded-xl border border-brand-border px-3 py-2"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block font-semibold text-brand-slate mb-1">Hero Headline</label>
                <input
                  type="text"
                  value={siteSettings.studioContent.heroTitle}
                  onChange={(e) =>
                    setSiteSettings({
                      ...siteSettings,
                      studioContent: { ...siteSettings.studioContent!, heroTitle: e.target.value },
                    })
                  }
                  className="w-full rounded-xl border border-brand-border px-3 py-2 font-bold"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block font-semibold text-brand-slate mb-1">Hero Description</label>
                <textarea
                  rows={2}
                  value={siteSettings.studioContent.heroDescription}
                  onChange={(e) =>
                    setSiteSettings({
                      ...siteSettings,
                      studioContent: {
                        ...siteSettings.studioContent!,
                        heroDescription: e.target.value,
                      },
                    })
                  }
                  className="w-full rounded-xl border border-brand-border px-3 py-2"
                />
              </div>
            </div>
            <ImageUploadInput
              label="Studio Desk Image"
              value={siteSettings.studioContent.heroImage}
              onChange={(url) =>
                setSiteSettings({
                  ...siteSettings,
                  studioContent: { ...siteSettings.studioContent!, heroImage: url },
                })
              }
            />
            <LinesEditor
              label="Why Kerala Story Paragraphs"
              values={siteSettings.studioContent.storyParagraphs || []}
              onChange={(next) =>
                setSiteSettings({
                  ...siteSettings,
                  studioContent: { ...siteSettings.studioContent!, storyParagraphs: next },
                })
              }
            />
            <LinesEditor
              label="Core Technology Stack"
              values={siteSettings.studioContent.techStack || []}
              onChange={(next) =>
                setSiteSettings({
                  ...siteSettings,
                  studioContent: { ...siteSettings.studioContent!, techStack: next },
                })
              }
            />
          </div>

          <div className="clay-card rounded-[28px] p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-extrabold">Working Principles</h2>
              <button
                type="button"
                onClick={() =>
                  setSiteSettings({
                    ...siteSettings,
                    studioContent: {
                      ...siteSettings.studioContent!,
                      principles: [
                        ...(siteSettings.studioContent!.principles || []),
                        {
                          code: `0${(siteSettings.studioContent!.principles || []).length + 1}`,
                          title: 'New Principle',
                          desc: 'Explain how we work.',
                        },
                      ],
                    },
                  })
                }
                className="inline-flex items-center gap-1 rounded-full bg-brand-tint px-3 py-1 font-bold text-brand-olive"
              >
                <Plus className="h-3.5 w-3.5" /> Add Principle
              </button>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {(siteSettings.studioContent.principles || []).map((pr, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-brand-border bg-brand-canvas p-4 space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <input
                      type="text"
                      value={pr.code}
                      onChange={(e) => {
                        const next = [...siteSettings.studioContent!.principles];
                        next[idx] = { ...pr, code: e.target.value };
                        setSiteSettings({
                          ...siteSettings,
                          studioContent: { ...siteSettings.studioContent!, principles: next },
                        });
                      }}
                      className="w-16 rounded-lg border border-brand-border bg-white px-2 py-1 font-mono font-bold text-brand-olive"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setSiteSettings({
                          ...siteSettings,
                          studioContent: {
                            ...siteSettings.studioContent!,
                            principles: siteSettings.studioContent!.principles.filter(
                              (_, i) => i !== idx
                            ),
                          },
                        })
                      }
                      className="text-red-500"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <input
                    type="text"
                    value={pr.title}
                    onChange={(e) => {
                      const next = [...siteSettings.studioContent!.principles];
                      next[idx] = { ...pr, title: e.target.value };
                      setSiteSettings({
                        ...siteSettings,
                        studioContent: { ...siteSettings.studioContent!, principles: next },
                      });
                    }}
                    className="w-full rounded-lg border border-brand-border bg-white px-2.5 py-1.5 font-bold"
                  />
                  <textarea
                    rows={2}
                    value={pr.desc}
                    onChange={(e) => {
                      const next = [...siteSettings.studioContent!.principles];
                      next[idx] = { ...pr, desc: e.target.value };
                      setSiteSettings({
                        ...siteSettings,
                        studioContent: { ...siteSettings.studioContent!, principles: next },
                      });
                    }}
                    className="w-full rounded-lg border border-brand-border bg-white px-2.5 py-1.5"
                  />
                </div>
              ))}
            </div>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="clay-lime clay-press inline-flex items-center gap-2 rounded-2xl px-7 py-3 font-extrabold"
          >
            <Save className="h-4 w-4" />
            {saving ? 'Saving Studio...' : 'Save Studio Content'}
          </button>
        </form>
      ) : tab === 'redirects' ? (
        <div className="grid gap-6 lg:grid-cols-12">
          <form
            onSubmit={handleCreateRedirect}
            className="lg:col-span-5 clay-card rounded-[28px] p-5 space-y-3 text-xs h-fit"
          >
            <h2 className="font-bold text-sm">Add 301 / 302 SEO Redirect</h2>
            <input
              type="text"
              required
              placeholder="From path (e.g. /old-pricing)"
              value={newRedirect.fromPath}
              onChange={(e) => setNewRedirect({ ...newRedirect, fromPath: e.target.value })}
              className="w-full rounded-xl border border-brand-border px-3 py-2 font-mono"
            />
            <input
              type="text"
              required
              placeholder="To path (e.g. /services/website-development)"
              value={newRedirect.toPath}
              onChange={(e) => setNewRedirect({ ...newRedirect, toPath: e.target.value })}
              className="w-full rounded-xl border border-brand-border px-3 py-2 font-mono"
            />
            <select
              value={newRedirect.statusCode}
              onChange={(e) =>
                setNewRedirect({ ...newRedirect, statusCode: Number(e.target.value) as 301 | 302 })
              }
              className="w-full rounded-xl border border-brand-border px-3 py-2 bg-white"
            >
              <option value={301}>301 Permanent Redirect</option>
              <option value={302}>302 Temporary Redirect</option>
            </select>
            <button
              type="submit"
              className="w-full rounded-full bg-brand-void py-2.5 font-bold text-brand-lime"
            >
              Save Redirect
            </button>
          </form>

          <div className="lg:col-span-7 clay-card rounded-[28px] overflow-hidden">
            <table className="w-full text-left text-xs">
              <thead className="bg-brand-canvas border-b border-brand-border font-mono text-brand-slate">
                <tr>
                  <th className="px-4 py-3">From</th>
                  <th className="px-4 py-3">To</th>
                  <th className="px-4 py-3">Code</th>
                  <th className="px-4 py-3 text-right">Remove</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-border font-mono">
                {redirects.map((r) => (
                  <tr key={r._id}>
                    <td className="px-4 py-3">{r.fromPath}</td>
                    <td className="px-4 py-3 text-brand-olive">{r.toPath}</td>
                    <td className="px-4 py-3">{r.statusCode}</td>
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => void handleDelete(r._id)}
                        className="text-red-500"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {tab === 'process' && siteSettings?.processContent && !editingItem && (
            <form
              onSubmit={(e) => void handleSaveSiteSection(e, 'Process Page Header & CTA')}
              className="clay-card rounded-[28px] p-6 space-y-4 text-xs"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-base font-extrabold">Process Page Header &amp; CTA (/process)</h2>
                <button
                  type="submit"
                  disabled={saving}
                  className="clay-lime clay-press inline-flex items-center gap-1.5 rounded-2xl px-4 py-2 font-extrabold"
                >
                  <Save className="h-3.5 w-3.5" /> Save Header
                </button>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  placeholder="Hero Title"
                  value={siteSettings.processContent.heroTitle}
                  onChange={(e) =>
                    setSiteSettings({
                      ...siteSettings,
                      processContent: { ...siteSettings.processContent!, heroTitle: e.target.value },
                    })
                  }
                  className="w-full rounded-xl border border-brand-border px-3 py-2 font-bold"
                />
                <input
                  type="text"
                  placeholder="CTA Title"
                  value={siteSettings.processContent.ctaTitle}
                  onChange={(e) =>
                    setSiteSettings({
                      ...siteSettings,
                      processContent: { ...siteSettings.processContent!, ctaTitle: e.target.value },
                    })
                  }
                  className="w-full rounded-xl border border-brand-border px-3 py-2"
                />
                <input
                  type="text"
                  placeholder="Hero Description"
                  value={siteSettings.processContent.heroDescription}
                  onChange={(e) =>
                    setSiteSettings({
                      ...siteSettings,
                      processContent: {
                        ...siteSettings.processContent!,
                        heroDescription: e.target.value,
                      },
                    })
                  }
                  className="sm:col-span-2 w-full rounded-xl border border-brand-border px-3 py-2"
                />
              </div>
            </form>
          )}

          <div className="grid gap-6 lg:grid-cols-12 items-start">
          {/* Items List */}
          <div
            className={`${
              editingItem ? 'lg:col-span-5' : 'lg:col-span-12'
            } grid gap-3 sm:grid-cols-2 ${editingItem ? '!grid-cols-1' : 'xl:grid-cols-3'}`}
          >
            {tab === 'process' &&
              processSteps.map((st) => (
                <div
                  key={st._id}
                  onClick={() => openEditor(st as unknown as Record<string, unknown>)}
                  className={`cursor-pointer rounded-2xl border p-4 transition-all space-y-1.5 ${
                    editingItem?._id === st._id
                      ? 'border-brand-olive bg-brand-tint/30'
                      : 'border-brand-border bg-white hover:border-brand-olive'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="font-bold text-brand-olive">Step {st.stepNumber}</span>
                    <span className="text-brand-slate">{st.duration}</span>
                  </div>
                  <div className="font-bold text-sm">{st.title}</div>
                  <div className="text-xs text-brand-slate line-clamp-2">{st.summary}</div>
                </div>
              ))}
            {tab === 'services' &&
              services.map((s) => (
                <div
                  key={s._id}
                  onClick={() => openEditor(s as unknown as Record<string, unknown>)}
                  className={`cursor-pointer rounded-2xl border p-4 transition-all space-y-2 ${
                    editingItem?._id === s._id
                      ? 'border-brand-olive bg-brand-tint/30'
                      : 'border-brand-border bg-white hover:border-brand-olive'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="rounded-full bg-brand-tint px-2 py-0.5 font-bold text-brand-olive">
                      {s.tierTag} ({s.serviceType || 'package'})
                    </span>
                    <span className="text-brand-slate">SEO {s.seoAudit?.score ?? 100}%</span>
                  </div>
                  <div className="font-bold text-sm">{s.title}</div>
                  <div className="text-xs text-brand-slate">
                    {s.priceLabel} • {s.deliveryDays} • /services/{s.slug}
                  </div>
                </div>
              ))}

            {tab === 'projects' &&
              projects.map((p) => (
                <div
                  key={p._id}
                  onClick={() => openEditor(p as unknown as Record<string, unknown>)}
                  className={`cursor-pointer rounded-2xl border p-4 transition-all space-y-2 ${
                    editingItem?._id === p._id
                      ? 'border-brand-olive bg-brand-tint/30'
                      : 'border-brand-border bg-white hover:border-brand-olive'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="rounded-full bg-brand-tint px-2 py-0.5 font-bold text-brand-olive">
                      {p.projectKind === 'concept' ? 'Concept' : 'Client'} • {p.category}
                    </span>
                    <span className="text-brand-slate">{p.district}</span>
                  </div>
                  <div className="font-bold text-sm">{p.title}</div>
                  <div className="text-xs font-mono text-brand-olive">{p.tierTag}</div>
                </div>
              ))}

            {tab === 'locations' &&
              locations.map((l) => (
                <div
                  key={l._id}
                  onClick={() => openEditor(l as unknown as Record<string, unknown>)}
                  className={`cursor-pointer rounded-2xl border p-4 transition-all space-y-1.5 ${
                    editingItem?._id === l._id
                      ? 'border-brand-olive bg-brand-tint/30'
                      : 'border-brand-border bg-white hover:border-brand-olive'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="font-bold text-brand-olive">{l.district}</span>
                    <span className="text-brand-slate">SEO {l.seoAudit?.score ?? 90}%</span>
                  </div>
                  <div className="font-bold text-sm">
                    {l.city} <span className="font-malayalam font-normal">({l.malayalamName})</span>
                  </div>
                  <div className="text-[11px] font-mono text-brand-slate">/kerala/{l.slug}</div>
                </div>
              ))}

            {tab === 'posts' &&
              posts.map((p) => (
                <div
                  key={p._id}
                  onClick={() => openEditor(p as unknown as Record<string, unknown>)}
                  className={`cursor-pointer rounded-2xl border p-4 transition-all space-y-1.5 ${
                    editingItem?._id === p._id
                      ? 'border-brand-olive bg-brand-tint/30'
                      : 'border-brand-border bg-white hover:border-brand-olive'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-brand-olive font-bold">{p.category}</span>
                    <span>AEO {p.seoAudit?.score ?? 90}%</span>
                  </div>
                  <div className="font-bold text-sm">{p.title}</div>
                  <div className="text-[11px] font-mono text-brand-slate">/guides/{p.slug}</div>
                </div>
              ))}
          </div>

          {/* Full-Field Active Editor */}
          {editingItem && (
            <form
              onSubmit={handleSaveEditor}
              className="lg:col-span-7 clay-card rounded-[28px] p-6 space-y-4 shadow-sm text-xs"
            >
              <div className="flex items-center justify-between border-b border-brand-border pb-3">
                <div>
                  <h2 className="font-extrabold text-base">
                    {editingItem._id ? 'Edit Entry' : 'Create New Entry'}
                  </h2>
                  <p className="text-[11px] font-mono text-brand-slate">
                    Slug: {String(editingItem.slug || '')}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {Boolean(editingItem._id) && (
                    <button
                      type="button"
                      onClick={() => void handleDelete(String(editingItem._id))}
                      className="rounded-full border border-red-200 px-3 py-1.5 font-semibold text-red-600"
                    >
                      Delete
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setEditingItem(null)}
                    className="rounded-lg border border-brand-border p-1.5"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {audit && (
                <div className="rounded-2xl border border-brand-olive/25 bg-brand-tint/35 p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-mono font-bold text-brand-olive">
                      SEO / AEO / GEO READINESS SCORE
                    </span>
                    <span className="text-sm font-extrabold text-brand-ink">
                      {audit.score}/100 ({audit.wordCount} body words)
                    </span>
                  </div>
                  <div className="grid gap-1.5 sm:grid-cols-2 text-[11px]">
                    {audit.checks.map((c) => (
                      <div key={c.id} className="flex items-start gap-1.5">
                        {c.passed ? (
                          <CheckCircle2 className="h-3.5 w-3.5 text-brand-olive shrink-0 mt-0.5" />
                        ) : (
                          <AlertCircle className="h-3.5 w-3.5 text-amber-600 shrink-0 mt-0.5" />
                        )}
                        <div>
                          <span className="font-semibold">{c.label}</span>
                          <span className="text-brand-slate block">{c.hint}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Common Fields */}
              <div className="grid gap-3 sm:grid-cols-2">
                {editingItem.slug !== undefined && (
                  <div>
                    <label className="block font-semibold text-brand-slate mb-1">Slug *</label>
                    <input
                      type="text"
                      required
                      value={String(editingItem.slug || '')}
                      onChange={(e) => setEditingItem({ ...editingItem, slug: e.target.value })}
                      className="w-full rounded-xl border border-brand-border px-3 py-2 font-mono"
                    />
                  </div>
                )}
                <div>
                  <label className="block font-semibold text-brand-slate mb-1">Status</label>
                  <select
                    value={String(editingItem.status || 'published')}
                    onChange={(e) => setEditingItem({ ...editingItem, status: e.target.value })}
                    className="w-full rounded-xl border border-brand-border px-3 py-2 bg-white"
                  >
                    <option value="published">Published</option>
                    <option value="draft">Draft</option>
                  </select>
                </div>

                {editingItem.title !== undefined && (
                  <div className="sm:col-span-2">
                    <label className="block font-semibold text-brand-slate mb-1">Title *</label>
                    <input
                      type="text"
                      required
                      value={String(editingItem.title || '')}
                      onChange={(e) => setEditingItem({ ...editingItem, title: e.target.value })}
                      className="w-full rounded-xl border border-brand-border px-3 py-2"
                    />
                  </div>
                )}
              </div>

              {/* PROCESS STEP SPECIFIC FIELDS */}
              {tab === 'process' && (
                <div className="space-y-3">
                  <div className="grid gap-3 sm:grid-cols-3">
                    <div>
                      <label className="block font-semibold text-brand-slate mb-1">Step Number</label>
                      <input
                        type="text"
                        required
                        value={String(editingItem.stepNumber || '')}
                        onChange={(e) =>
                          setEditingItem({ ...editingItem, stepNumber: e.target.value })
                        }
                        className="w-full rounded-xl border border-brand-border px-3 py-2 font-mono"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-brand-slate mb-1">Duration</label>
                      <input
                        type="text"
                        required
                        value={String(editingItem.duration || '')}
                        onChange={(e) =>
                          setEditingItem({ ...editingItem, duration: e.target.value })
                        }
                        className="w-full rounded-xl border border-brand-border px-3 py-2"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-brand-slate mb-1">Display Order</label>
                      <input
                        type="number"
                        value={Number(editingItem.displayOrder || 1)}
                        onChange={(e) =>
                          setEditingItem({ ...editingItem, displayOrder: Number(e.target.value) })
                        }
                        className="w-full rounded-xl border border-brand-border px-3 py-2"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block font-semibold text-brand-slate mb-1">Summary</label>
                    <textarea
                      rows={3}
                      required
                      value={String(editingItem.summary || '')}
                      onChange={(e) => setEditingItem({ ...editingItem, summary: e.target.value })}
                      className="w-full rounded-xl border border-brand-border px-3 py-2"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-brand-slate mb-1">Deliverable</label>
                    <input
                      type="text"
                      required
                      value={String(editingItem.deliverable || '')}
                      onChange={(e) =>
                        setEditingItem({ ...editingItem, deliverable: e.target.value })
                      }
                      className="w-full rounded-xl border border-brand-border px-3 py-2"
                    />
                  </div>
                </div>
              )}

              {/* SERVICE SPECIFIC FIELDS */}
              {tab === 'services' && (
                <div className="space-y-3">
                  <div className="grid gap-3 sm:grid-cols-3">
                    <div>
                      <label className="block font-semibold text-brand-slate mb-1">Type</label>
                      <select
                        value={String(editingItem.serviceType || 'package')}
                        onChange={(e) =>
                          setEditingItem({ ...editingItem, serviceType: e.target.value })
                        }
                        className="w-full rounded-xl border border-brand-border px-3 py-2 bg-white"
                      >
                        <option value="package">Pricing Package</option>
                        <option value="discipline">Discipline Page</option>
                      </select>
                    </div>
                    <div>
                      <label className="block font-semibold text-brand-slate mb-1">Tag</label>
                      <input
                        type="text"
                        value={String(editingItem.tierTag || '')}
                        onChange={(e) => setEditingItem({ ...editingItem, tierTag: e.target.value })}
                        className="w-full rounded-xl border border-brand-border px-3 py-2 font-mono"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-brand-slate mb-1">Order</label>
                      <input
                        type="number"
                        value={Number(editingItem.displayOrder || 1)}
                        onChange={(e) =>
                          setEditingItem({ ...editingItem, displayOrder: Number(e.target.value) || 1 })
                        }
                        className="w-full rounded-xl border border-brand-border px-3 py-2 font-mono"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-brand-slate mb-1">
                        Price Label
                      </label>
                      <input
                        type="text"
                        value={String(editingItem.priceLabel || '')}
                        onChange={(e) =>
                          setEditingItem({ ...editingItem, priceLabel: e.target.value })
                        }
                        className="w-full rounded-xl border border-brand-border px-3 py-2"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-brand-slate mb-1">
                        Base INR Price
                      </label>
                      <input
                        type="number"
                        value={Number(editingItem.startingPriceInr || 999)}
                        onChange={(e) =>
                          setEditingItem({
                            ...editingItem,
                            startingPriceInr: Number(e.target.value) || 0,
                          })
                        }
                        className="w-full rounded-xl border border-brand-border px-3 py-2 font-mono"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-brand-slate mb-1">Delivery</label>
                      <input
                        type="text"
                        value={String(editingItem.deliveryDays || '')}
                        onChange={(e) =>
                          setEditingItem({ ...editingItem, deliveryDays: e.target.value })
                        }
                        className="w-full rounded-xl border border-brand-border px-3 py-2"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block font-semibold text-brand-slate mb-1">
                      Short Tagline
                    </label>
                    <input
                      type="text"
                      value={String(editingItem.shortTagline || '')}
                      onChange={(e) =>
                        setEditingItem({ ...editingItem, shortTagline: e.target.value })
                      }
                      className="w-full rounded-xl border border-brand-border px-3 py-2"
                    />
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <LinesEditor
                      label="What We Build"
                      values={(editingItem.whatWeBuild as string[]) || []}
                      onChange={(next) => setEditingItem({ ...editingItem, whatWeBuild: next })}
                    />
                    <LinesEditor
                      label="Features"
                      values={(editingItem.features as string[]) || []}
                      onChange={(next) => setEditingItem({ ...editingItem, features: next })}
                    />
                    <LinesEditor
                      label="Deliverables"
                      values={(editingItem.deliverables as string[]) || []}
                      onChange={(next) => setEditingItem({ ...editingItem, deliverables: next })}
                    />
                    <div>
                      <label className="block font-semibold text-brand-slate mb-1">
                        Technologies (comma-separated)
                      </label>
                      <input
                        type="text"
                        value={((editingItem.technologies as string[]) || []).join(', ')}
                        onChange={(e) =>
                          setEditingItem({
                            ...editingItem,
                            technologies: e.target.value
                              .split(',')
                              .map((s) => s.trim())
                              .filter(Boolean),
                          })
                        }
                        className="w-full rounded-xl border border-brand-border px-3 py-2"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* PORTFOLIO PROJECT SPECIFIC FIELDS */}
              {tab === 'projects' && (
                <div className="space-y-3">
                  <div className="grid gap-3 sm:grid-cols-3">
                    <div>
                      <label className="block font-semibold text-brand-slate mb-1">
                        Project Kind
                      </label>
                      <select
                        value={String(editingItem.projectKind || 'concept')}
                        onChange={(e) =>
                          setEditingItem({ ...editingItem, projectKind: e.target.value })
                        }
                        className="w-full rounded-xl border border-brand-border px-3 py-2 bg-white"
                      >
                        <option value="concept">Concept Showcase</option>
                        <option value="client">Completed Client Work</option>
                      </select>
                    </div>
                    <div>
                      <label className="block font-semibold text-brand-slate mb-1">Category</label>
                      <select
                        value={String(editingItem.category || 'Websites')}
                        onChange={(e) => setEditingItem({ ...editingItem, category: e.target.value })}
                        className="w-full rounded-xl border border-brand-border px-3 py-2 bg-white"
                      >
                        <option value="Websites">Websites</option>
                        <option value="E-commerce">E-commerce</option>
                        <option value="Software">Software</option>
                        <option value="UI/UX">UI/UX</option>
                      </select>
                    </div>
                    <div>
                      <label className="block font-semibold text-brand-slate mb-1">District</label>
                      <input
                        type="text"
                        value={String(editingItem.district || '')}
                        onChange={(e) => setEditingItem({ ...editingItem, district: e.target.value })}
                        className="w-full rounded-xl border border-brand-border px-3 py-2"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-brand-slate mb-1">
                        Client / Label
                      </label>
                      <input
                        type="text"
                        value={String(editingItem.clientName || '')}
                        onChange={(e) =>
                          setEditingItem({ ...editingItem, clientName: e.target.value })
                        }
                        className="w-full rounded-xl border border-brand-border px-3 py-2"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-brand-slate mb-1">Industry</label>
                      <input
                        type="text"
                        value={String(editingItem.industry || '')}
                        onChange={(e) => setEditingItem({ ...editingItem, industry: e.target.value })}
                        className="w-full rounded-xl border border-brand-border px-3 py-2"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-brand-slate mb-1">Tier Tag</label>
                      <input
                        type="text"
                        value={String(editingItem.tierTag || '')}
                        onChange={(e) => setEditingItem({ ...editingItem, tierTag: e.target.value })}
                        className="w-full rounded-xl border border-brand-border px-3 py-2 font-mono"
                      />
                    </div>
                  </div>

                  <ImageUploadInput
                    label="Hero / Laptop Showcase Image"
                    value={String(editingItem.heroImage || '')}
                    onChange={(url) =>
                      setEditingItem({
                        ...editingItem,
                        heroImage: url,
                        desktopPreviewImage: editingItem.desktopPreviewImage || url,
                        mobilePreviewImage: editingItem.mobilePreviewImage || url,
                      })
                    }
                  />

                  <div>
                    <label className="block font-semibold text-brand-slate mb-1">Summary</label>
                    <textarea
                      rows={2}
                      value={String(editingItem.summary || '')}
                      onChange={(e) => setEditingItem({ ...editingItem, summary: e.target.value })}
                      className="w-full rounded-xl border border-brand-border px-3 py-2"
                    />
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <LinesEditor
                      label="Project Objectives"
                      values={(editingItem.objectives as string[]) || []}
                      onChange={(next) => setEditingItem({ ...editingItem, objectives: next })}
                    />
                    <LinesEditor
                      label="Verified Outcomes (only for real client work)"
                      values={(editingItem.actualOutcomes as string[]) || []}
                      onChange={(next) => setEditingItem({ ...editingItem, actualOutcomes: next })}
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-brand-slate mb-1">Challenge</label>
                    <textarea
                      rows={2}
                      value={String(editingItem.challenge || '')}
                      onChange={(e) => setEditingItem({ ...editingItem, challenge: e.target.value })}
                      className="w-full rounded-xl border border-brand-border px-3 py-2"
                    />
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className="block font-semibold text-brand-slate mb-1">
                        Design Approach
                      </label>
                      <textarea
                        rows={2}
                        value={String(editingItem.designApproach || '')}
                        onChange={(e) =>
                          setEditingItem({ ...editingItem, designApproach: e.target.value })
                        }
                        className="w-full rounded-xl border border-brand-border px-3 py-2"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-brand-slate mb-1">
                        Development Approach
                      </label>
                      <textarea
                        rows={2}
                        value={String(editingItem.developmentApproach || '')}
                        onChange={(e) =>
                          setEditingItem({ ...editingItem, developmentApproach: e.target.value })
                        }
                        className="w-full rounded-xl border border-brand-border px-3 py-2"
                      />
                    </div>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className="block font-semibold text-brand-slate mb-1">
                        Tech Stack (comma-separated)
                      </label>
                      <input
                        type="text"
                        value={((editingItem.techStack as string[]) || []).join(', ')}
                        onChange={(e) =>
                          setEditingItem({
                            ...editingItem,
                            techStack: e.target.value
                              .split(',')
                              .map((s) => s.trim())
                              .filter(Boolean),
                          })
                        }
                        className="w-full rounded-xl border border-brand-border px-3 py-2"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-brand-slate mb-1">
                        Outcome / Prototype Label
                      </label>
                      <input
                        type="text"
                        value={String(editingItem.outcomeMetric || '')}
                        onChange={(e) =>
                          setEditingItem({ ...editingItem, outcomeMetric: e.target.value })
                        }
                        className="w-full rounded-xl border border-brand-border px-3 py-2"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* LOCATION FIELDS */}
              {tab === 'locations' && (
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="block font-semibold text-brand-slate mb-1">City</label>
                    <input
                      type="text"
                      value={String(editingItem.city || '')}
                      onChange={(e) => setEditingItem({ ...editingItem, city: e.target.value })}
                      className="w-full rounded-xl border border-brand-border px-3 py-2"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-brand-slate mb-1">
                      Malayalam Name
                    </label>
                    <input
                      type="text"
                      value={String(editingItem.malayalamName || '')}
                      onChange={(e) =>
                        setEditingItem({ ...editingItem, malayalamName: e.target.value })
                      }
                      className="w-full rounded-xl border border-brand-border px-3 py-2"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block font-semibold text-brand-slate mb-1">Hero Title</label>
                    <input
                      type="text"
                      value={String(editingItem.heroTitle || '')}
                      onChange={(e) =>
                        setEditingItem({ ...editingItem, heroTitle: e.target.value })
                      }
                      className="w-full rounded-xl border border-brand-border px-3 py-2"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block font-semibold text-brand-slate mb-1">
                      Local Market Reality
                    </label>
                    <textarea
                      rows={2}
                      value={String(editingItem.localInsight || '')}
                      onChange={(e) =>
                        setEditingItem({ ...editingItem, localInsight: e.target.value })
                      }
                      className="w-full rounded-xl border border-brand-border px-3 py-2"
                    />
                  </div>
                </div>
              )}

              {/* POST / GUIDE FIELDS */}
              {tab === 'posts' && (
                <div className="space-y-3">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className="block font-semibold text-brand-slate mb-1">Category</label>
                      <input
                        type="text"
                        value={String(editingItem.category || '')}
                        onChange={(e) =>
                          setEditingItem({ ...editingItem, category: e.target.value })
                        }
                        className="w-full rounded-xl border border-brand-border px-3 py-2"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-brand-slate mb-1">
                        Reading Minutes
                      </label>
                      <input
                        type="number"
                        value={Number(editingItem.readingTimeMinutes || 4)}
                        onChange={(e) =>
                          setEditingItem({
                            ...editingItem,
                            readingTimeMinutes: Number(e.target.value) || 4,
                          })
                        }
                        className="w-full rounded-xl border border-brand-border px-3 py-2 font-mono"
                      />
                    </div>
                  </div>
                  <ImageUploadInput
                    label="Guide Cover Image"
                    value={String(editingItem.coverImage || '')}
                    onChange={(url) => setEditingItem({ ...editingItem, coverImage: url })}
                  />
                </div>
              )}

              {/* SHARED AEO / BODY / FAQS / SEO */}
              {editingItem.answerFirstSummary !== undefined && (
                <div>
                  <label className="block font-semibold text-brand-slate mb-1">
                    AEO Answer-First Summary (25–75 words)
                  </label>
                  <textarea
                    rows={3}
                    value={String(editingItem.answerFirstSummary || '')}
                    onChange={(e) =>
                      setEditingItem({ ...editingItem, answerFirstSummary: e.target.value })
                    }
                    onBlur={() => void runAuditPreview(editingItem)}
                    className="w-full rounded-xl border border-brand-border px-3 py-2"
                  />
                </div>
              )}

              {editingItem.body !== undefined && (
                <div>
                  <label className="block font-semibold text-brand-slate mb-1">
                    Full Markdown Content (## Headings, - Bullets)
                  </label>
                  <textarea
                    rows={6}
                    value={String(editingItem.body || '')}
                    onChange={(e) => setEditingItem({ ...editingItem, body: e.target.value })}
                    onBlur={() => void runAuditPreview(editingItem)}
                    className="w-full rounded-xl border border-brand-border px-3 py-2 font-mono text-[11px]"
                  />
                </div>
              )}

              {editingItem.faqs !== undefined && (
                <FaqListEditor
                  faqs={(editingItem.faqs as FaqItem[]) || []}
                  onChange={(next) => setEditingItem({ ...editingItem, faqs: next })}
                />
              )}

              {editingItem.metaTitle !== undefined && (
                <div className="grid gap-3">
                  <div>
                    <label className="block font-semibold text-brand-slate mb-1">
                      SEO Meta Title
                    </label>
                    <input
                      type="text"
                      value={String(editingItem.metaTitle || '')}
                      onChange={(e) =>
                        setEditingItem({ ...editingItem, metaTitle: e.target.value })
                      }
                      onBlur={() => void runAuditPreview(editingItem)}
                      className="w-full rounded-xl border border-brand-border px-3 py-2"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-brand-slate mb-1">
                      SEO Meta Description
                    </label>
                    <textarea
                      rows={2}
                      value={String(editingItem.metaDescription || '')}
                      onChange={(e) =>
                        setEditingItem({ ...editingItem, metaDescription: e.target.value })
                      }
                      onBlur={() => void runAuditPreview(editingItem)}
                      className="w-full rounded-xl border border-brand-border px-3 py-2"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-brand-slate mb-1">
                      Keywords (comma-separated)
                    </label>
                    <input
                      type="text"
                      value={((editingItem.keywords as string[]) || []).join(', ')}
                      onChange={(e) =>
                        setEditingItem({
                          ...editingItem,
                          keywords: e.target.value
                            .split(',')
                            .map((s) => s.trim())
                            .filter(Boolean),
                        })
                      }
                      className="w-full rounded-xl border border-brand-border px-3 py-2"
                    />
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={saving}
                className="clay-lime clay-press w-full inline-flex items-center justify-center gap-2 rounded-2xl py-3 text-xs font-extrabold"
              >
                <Save className="h-4 w-4" />
                {saving ? 'Publishing...' : 'Save & Publish to Live Site'}
              </button>
            </form>
          )}
          </div>
        </div>
      )}
    </AdminShell>
  );
}
