'use client';

import React, { useMemo, useState } from 'react';
import {
  Check,
  ArrowRight,
  Loader2,
  CheckCircle2,
  SlidersHorizontal,
  Zap,
  ReceiptText,
} from 'lucide-react';
import { clientApi } from '@/lib/api';
import { EstimatorConfigItem } from '@/lib/types';

const DEFAULT_CONFIG: EstimatorConfigItem = {
  headline: 'Configure your build in 30 seconds.',
  subheadline:
    'Pick a package, page scale, delivery speed, and optional feature modules for a live itemized quote.',
  hostingDisclaimer: 'Hosting & domain registration are billed separately at actuals.',
  expressMultiplierFee: 999,
  expressTimelineNote: 'Priority express lane (cuts turnaround up to 35%)',
  tiers: [
    {
      id: 'Starter.exe',
      label: 'Starter.exe',
      sub: 'Static site & essential pages',
      basePrice: 999,
      maxPrice: 1999,
      minDays: 1,
      maxDays: 3,
      timelineLabel: '1–3 Days',
      active: true,
    },
    {
      id: 'Business.exe',
      label: 'Business.exe',
      sub: 'Dynamic multi-page SEO + CMS',
      basePrice: 2999,
      maxPrice: 4499,
      minDays: 3,
      maxDays: 6,
      timelineLabel: '3–6 Days',
      active: true,
    },
    {
      id: 'Commerce.exe',
      label: 'Commerce.exe',
      sub: 'E-Commerce + UPI / COD checkout',
      basePrice: 4999,
      maxPrice: 8999,
      minDays: 5,
      maxDays: 10,
      timelineLabel: '5–10 Days',
      active: true,
    },
    {
      id: 'Software.exe',
      label: 'Software.exe',
      sub: 'Custom CRM / MERN web software',
      basePrice: 9999,
      maxPrice: 25000,
      minDays: 7,
      maxDays: 24,
      timelineLabel: '1–4 Weeks',
      active: true,
    },
  ],
  scales: [
    {
      id: 'compact',
      label: '1–4 Pages / Core Flow',
      pagesNote: 'Essential landing or micro-site',
      extraPrice: 0,
      extraDays: 0,
    },
    {
      id: 'growth',
      label: '5–10 Pages / CMS',
      pagesNote: 'Multi-service & district SEO pages',
      extraPrice: 999,
      extraDays: 2,
    },
    {
      id: 'portal',
      label: '10+ Pages / Multi-Role Portal',
      pagesNote: 'Custom dashboards & complex views',
      extraPrice: 2499,
      extraDays: 5,
    },
  ],
  addons: [
    {
      id: 'local_seo',
      label: 'Google Maps + District SEO Pack',
      category: 'Visibility',
      description: 'LocalBusiness JSON-LD + /llms.txt + Search Console setup',
      price: 499,
      extraDays: 1,
      active: true,
    },
    {
      id: 'meta_crm',
      label: 'Meta Lead Forms + Admin Sync',
      category: 'Automation',
      description: 'Instant IG/FB Lead webhook + IST timestamps + CAPI',
      price: 1499,
      extraDays: 2,
      active: true,
    },
    {
      id: 'malayalam_ui',
      label: 'Malayalam + EN Language Toggle',
      category: 'Localization',
      description: 'Noto Sans Malayalam typography + dual copy switch',
      price: 499,
      extraDays: 1,
      active: true,
    },
    {
      id: 'upi_booking',
      label: 'Razorpay UPI / Slot Booking',
      category: 'Payments',
      description: 'GPay / PhonePe intent checkout or appointment calendar',
      price: 999,
      extraDays: 2,
      active: true,
    },
  ],
};

export function ChayaEstimator({
  whatsappNumber = '919999999999',
  config,
}: {
  whatsappNumber?: string;
  config?: EstimatorConfigItem | null;
}) {
  const cfg = config && config.tiers?.length ? config : DEFAULT_CONFIG;
  const activeTiers = useMemo(() => cfg.tiers.filter((t) => t.active !== false), [cfg.tiers]);
  const activeAddons = useMemo(() => cfg.addons.filter((a) => a.active !== false), [cfg.addons]);
  const scales = cfg.scales?.length ? cfg.scales : DEFAULT_CONFIG.scales;

  const [selectedTier, setSelectedTier] = useState(activeTiers[0]?.id || 'Starter.exe');
  const [selectedScale, setSelectedScale] = useState(scales[0]?.id || 'compact');
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>(
    activeAddons[0] ? [activeAddons[0].id] : []
  );
  const [expressDelivery, setExpressDelivery] = useState(false);
  const [domainStatus, setDomainStatus] = useState('Need setup guidance (separate)');
  const [district, setDistrict] = useState('Kochi / Ernakulam');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedIst, setSubmittedIst] = useState('');
  const [error, setError] = useState('');

  const tierObj = activeTiers.find((t) => t.id === selectedTier) || activeTiers[0];
  const scaleObj = scales.find((s) => s.id === selectedScale) || scales[0];

  const calculation = useMemo(() => {
    const pickedAddons = activeAddons.filter((a) => selectedAddOns.includes(a.id));
    const addonSum = pickedAddons.reduce((s, a) => s + a.price, 0);
    const addonDays = pickedAddons.reduce((s, a) => s + (a.extraDays || 0), 0);
    const expressFee = expressDelivery ? cfg.expressMultiplierFee || 999 : 0;
    const scaleFee = scaleObj?.extraPrice || 0;
    const scaleDays = scaleObj?.extraDays || 0;

    const minPrice = tierObj.basePrice + scaleFee + addonSum + expressFee;
    const maxPrice = tierObj.maxPrice + scaleFee + addonSum + expressFee;

    let minDays = (tierObj.minDays || 1) + scaleDays + Math.floor(addonDays / 2);
    let maxDays = (tierObj.maxDays || 3) + scaleDays + addonDays;

    if (expressDelivery) {
      minDays = Math.max(1, Math.round(minDays * 0.65));
      maxDays = Math.max(minDays + 1, Math.round(maxDays * 0.65));
    }

    const timelineText = `${minDays}–${maxDays} Days`;
    const rangeText = `₹${minPrice.toLocaleString('en-IN')} – ₹${maxPrice.toLocaleString('en-IN')}`;

    return {
      pickedAddons,
      addonSum,
      scaleFee,
      expressFee,
      minPrice,
      maxPrice,
      rangeText,
      timelineText,
    };
  }, [tierObj, scaleObj, activeAddons, selectedAddOns, expressDelivery, cfg.expressMultiplierFee]);

  function toggleAddOn(id: string) {
    setSelectedAddOns((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  async function handleEstimateSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const addOnLabels = calculation.pickedAddons.map((a) => `${a.label} (+₹${a.price})`);

      const res = await clientApi<{ success: boolean; submittedAtIst: string }>('/public/leads', {
        method: 'POST',
        body: JSON.stringify({
          name,
          phone,
          businessName,
          district,
          serviceInterest: `${tierObj.label} (${calculation.timelineText})`,
          estimatedBudget: calculation.rangeText,
          message: `Scale: ${scaleObj.label} | Delivery: ${
            expressDelivery ? 'Express Priority' : 'Standard'
          } | Domain/Hosting: ${domainStatus} | Modules: ${
            addOnLabels.join(', ') || 'None'
          }`,
          source: 'chaya_estimator',
          estimatorBreakdown: {
            packageTier: `${tierObj.label} • ${scaleObj.label}`,
            timeline: calculation.timelineText,
            addOns: [
              ...(expressDelivery ? [`Express Priority (+₹${calculation.expressFee})`] : []),
              ...addOnLabels,
            ],
            estimatedRange: calculation.rangeText,
          },
        }),
      });
      setSubmittedIst(res.submittedAtIst || 'Just now');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Submission error.');
    } finally {
      setSubmitting(false);
    }
  }

  const waEstimateLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    `Hi Malayali.exe! Advanced Project Estimate:\n• Package: ${tierObj.label} (${scaleObj.label})\n• Modules: ${
      calculation.pickedAddons.map((a) => a.label).join(', ') || 'None'
    }\n• Speed: ${expressDelivery ? 'Express Priority' : 'Standard'} (${
      calculation.timelineText
    })\n• Estimate: ${calculation.rangeText} (${cfg.hostingDisclaimer})\n• District: ${district}\n• Name: ${name || 'Interested Client'}`
  )}`;

  return (
    <section id="estimator" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="clay-card rounded-[34px] p-5 sm:p-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-brand-border/60 pb-6">
          <div>
            <div className="clay-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[11px] font-mono uppercase tracking-wider text-brand-olive font-bold">
              <SlidersHorizontal className="h-3.5 w-3.5" />
              Interactive Cost Estimator
            </div>
            <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold tracking-tight text-brand-ink">
              {cfg.headline}
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm text-brand-slate max-w-xl">
              <span className="font-semibold text-brand-ink">{cfg.hostingDisclaimer}</span>
            </p>
          </div>
          <div className="clay-obsidian rounded-[24px] px-6 py-4 text-white shrink-0">
            <div className="text-[11px] font-mono uppercase tracking-wider text-neutral-400">
              Live Estimate • {calculation.timelineText}
            </div>
            <div className="text-xl sm:text-2xl font-extrabold text-brand-lime mt-0.5">
              {calculation.rangeText}
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          {/* Left Configuration Controls */}
          <div className="lg:col-span-7 space-y-7">
            {/* 1. Base Package */}
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-brand-slate mb-3 font-bold">
                1. Base Package
              </div>
              <div className="grid gap-3.5 sm:grid-cols-2">
                {activeTiers.map((tier) => {
                  const active = tier.id === selectedTier;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => setSelectedTier(tier.id)}
                      className={`clay-press text-left rounded-[24px] p-4 ${
                        active
                          ? 'clay-tint ring-2 ring-brand-olive/60'
                          : 'clay-card-sm'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-bold text-brand-ink">
                          {tier.label}
                        </span>
                        <span className="clay-pill rounded-full px-2.5 py-0.5 text-[11px] font-semibold text-brand-olive">
                          {tier.timelineLabel}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs text-brand-slate">{tier.sub}</p>
                      <div className="mt-2 text-sm font-extrabold text-brand-ink">
                        From ₹{tier.basePrice.toLocaleString('en-IN')}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Page Scale & Speed */}
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <div className="text-xs font-mono uppercase tracking-wider text-brand-slate mb-2.5 font-bold">
                  2. Page Scope
                </div>
                <div className="space-y-2.5">
                  {scales.map((sc) => {
                    const active = sc.id === selectedScale;
                    return (
                      <button
                        key={sc.id}
                        type="button"
                        onClick={() => setSelectedScale(sc.id)}
                        className={`clay-press w-full text-left rounded-[20px] px-4 py-3 text-xs flex items-center justify-between ${
                          active
                            ? 'clay-tint ring-2 ring-brand-olive/60 font-semibold text-brand-ink'
                            : 'clay-card-sm text-brand-slate'
                        }`}
                      >
                        <div>
                          <div className="text-brand-ink font-semibold">{sc.label}</div>
                          <div className="text-[11px] text-brand-slate">{sc.pagesNote}</div>
                        </div>
                        <span className="font-mono text-[11px] text-brand-olive font-bold shrink-0 ml-2">
                          {sc.extraPrice > 0 ? `+₹${sc.extraPrice}` : 'Included'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="text-xs font-mono uppercase tracking-wider text-brand-slate mb-2.5 font-bold">
                  3. Delivery Speed
                </div>
                <div className="space-y-2.5">
                  <button
                    type="button"
                    onClick={() => setExpressDelivery(false)}
                    className={`clay-press w-full text-left rounded-[20px] px-4 py-3 text-xs flex items-center justify-between ${
                      !expressDelivery
                        ? 'clay-tint ring-2 ring-brand-olive/60 font-semibold text-brand-ink'
                        : 'clay-card-sm text-brand-slate'
                    }`}
                  >
                    <div>
                      <div className="font-semibold text-brand-ink">Standard Delivery</div>
                      <div className="text-[11px] text-brand-slate">Balanced QA &amp; launch</div>
                    </div>
                    <span className="font-mono text-[11px] text-brand-olive font-bold">+₹0</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setExpressDelivery(true)}
                    className={`clay-press w-full text-left rounded-[20px] px-4 py-3 text-xs flex items-center justify-between ${
                      expressDelivery
                        ? 'clay-tint ring-2 ring-brand-olive/60 font-semibold text-brand-ink'
                        : 'clay-card-sm text-brand-slate'
                    }`}
                  >
                    <div>
                      <div className="font-semibold text-brand-ink flex items-center gap-1">
                        <Zap className="h-3.5 w-3.5 text-brand-olive" /> Express Priority
                      </div>
                      <div className="text-[11px] text-brand-slate">Cuts delivery up to 35%</div>
                    </div>
                    <span className="font-mono text-[11px] text-brand-olive font-bold shrink-0 ml-2">
                      +₹{cfg.expressMultiplierFee}
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {/* 4. Optional Feature Modules */}
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-brand-slate mb-3 font-bold">
                4. Feature Add-ons
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {activeAddons.map((addon) => {
                  const checked = selectedAddOns.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => toggleAddOn(addon.id)}
                      className={`clay-press flex items-start justify-between rounded-[20px] px-4 py-3 text-left text-xs ${
                        checked
                          ? 'clay-tint ring-2 ring-brand-olive/60 text-brand-ink'
                          : 'clay-card-sm text-brand-slate'
                      }`}
                    >
                      <span className="flex items-start gap-2.5 pr-2">
                        <span
                          className={`mt-0.5 h-4 w-4 rounded-md flex items-center justify-center shrink-0 ${
                            checked
                              ? 'bg-brand-olive text-white shadow-sm'
                              : 'clay-input'
                          }`}
                        >
                          {checked && <Check className="h-3 w-3" />}
                        </span>
                        <span>
                          <span className="block font-semibold text-brand-ink">{addon.label}</span>
                        </span>
                      </span>
                      <span className="font-mono text-[11px] text-brand-olive font-bold shrink-0">
                        +₹{addon.price}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Live Itemized Breakdown + Lock Form */}
          <div className="lg:col-span-5 space-y-5">
            <div className="clay-stage rounded-[26px] p-5 space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono uppercase font-bold text-brand-olive">
                <ReceiptText className="h-4 w-4" /> Summary
              </div>
              <div className="space-y-1.5 text-xs border-b border-black/10 pb-3">
                <div className="flex justify-between">
                  <span className="text-brand-slate">{tierObj.label} Base</span>
                  <span className="font-mono font-semibold text-brand-ink">
                    ₹{tierObj.basePrice.toLocaleString('en-IN')}–₹
                    {tierObj.maxPrice.toLocaleString('en-IN')}
                  </span>
                </div>
                {calculation.scaleFee > 0 && (
                  <div className="flex justify-between">
                    <span className="text-brand-slate">{scaleObj.label}</span>
                    <span className="font-mono text-brand-ink">+₹{calculation.scaleFee}</span>
                  </div>
                )}
                {calculation.expressFee > 0 && (
                  <div className="flex justify-between">
                    <span className="text-brand-slate">Express Priority</span>
                    <span className="font-mono text-brand-ink">+₹{calculation.expressFee}</span>
                  </div>
                )}
                {calculation.pickedAddons.map((a) => (
                  <div key={a.id} className="flex justify-between">
                    <span className="text-brand-slate truncate pr-2">{a.label}</span>
                    <span className="font-mono text-brand-ink shrink-0">+₹{a.price}</span>
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between text-xs font-extrabold">
                <span>Estimated ({calculation.timelineText})</span>
                <span className="font-mono text-brand-olive">{calculation.rangeText}</span>
              </div>
            </div>

            <div className="clay-stage rounded-[26px] p-6">
              {submittedIst ? (
                <div className="space-y-4 py-2">
                  <div className="flex items-center gap-2 text-brand-olive">
                    <CheckCircle2 className="h-6 w-6" />
                    <h3 className="text-lg font-bold text-brand-ink">Estimate Saved</h3>
                  </div>
                  <p className="text-sm text-brand-slate">
                    Logged at <span className="font-mono font-semibold">{submittedIst}</span> for{' '}
                    <strong>{tierObj.label}</strong> ({calculation.rangeText}).
                  </p>
                  <a
                    href={waEstimateLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="clay-lime clay-press inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-extrabold"
                  >
                    Open Quote in WhatsApp <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              ) : (
                <form onSubmit={handleEstimateSubmit} className="space-y-3">
                  <div className="text-sm font-bold text-brand-ink">
                    Lock quote &amp; get sample links
                  </div>
                  <input
                    type="text"
                    required
                    placeholder="Your Name *"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="clay-input w-full rounded-2xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-brand-olive focus:outline-none"
                  />
                  <input
                    type="tel"
                    required
                    placeholder="WhatsApp Number *"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="clay-input w-full rounded-2xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-brand-olive focus:outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Shop / Business Name"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    className="clay-input w-full rounded-2xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-brand-olive focus:outline-none"
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <select
                      value={district}
                      onChange={(e) => setDistrict(e.target.value)}
                      className="clay-input w-full rounded-2xl px-3.5 py-2.5 text-xs focus:ring-2 focus:ring-brand-olive focus:outline-none"
                    >
                      <option>Kochi / Ernakulam</option>
                      <option>Thiruvananthapuram</option>
                      <option>Kozhikode</option>
                      <option>Thrissur</option>
                      <option>Malappuram</option>
                      <option>Kannur</option>
                      <option>Alappuzha</option>
                      <option>Kottayam</option>
                      <option>Other Kerala / Gulf NRI</option>
                    </select>
                    <select
                      value={domainStatus}
                      onChange={(e) => setDomainStatus(e.target.value)}
                      className="clay-input w-full rounded-2xl px-3.5 py-2.5 text-xs focus:ring-2 focus:ring-brand-olive focus:outline-none"
                    >
                      <option>Need setup guidance (separate)</option>
                      <option>Already own domain &amp; hosting</option>
                      <option>Free subdomain starter first</option>
                    </select>
                  </div>

                  {error && <p className="text-xs text-red-600">{error}</p>}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="clay-lime clay-press w-full inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-extrabold"
                  >
                    {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                    {submitting ? 'Saving Estimate...' : 'Request Project Roadmap'}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <a
                    href={waEstimateLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-center text-xs font-semibold text-brand-olive hover:underline pt-1"
                  >
                    Or send estimate directly on WhatsApp
                  </a>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
