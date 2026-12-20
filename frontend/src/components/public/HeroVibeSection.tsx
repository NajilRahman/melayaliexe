'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { SiteSettingsItem, VibeMode } from '@/lib/types';
import { HighCraftLaptop } from './DeviceMockups';

const SHOWCASE_TABS = [
  {
    id: 'cafe',
    tabLabel: 'Cafe • Kochi',
    brandName: 'Kochi Bean Co.',
    domain: 'kochibeanco.in',
    navItems: ['Menu', 'Roasts', 'Visit'],
    location: 'Panampilly Nagar, Kochi',
    headline: 'A Kochi café with local flavour.',
    sub: 'Specialty coffee & direct WhatsApp table bookings.',
    cta: 'Book Table',
    image: '/images/concept-cafe.jpg',
    slug: 'kochi-bean-co-cafe-concept',
    tier: 'Starter.exe • ₹999',
    chips: ['Daily Roasts', 'Open 8am–10pm', 'Map Pin'],
  },
  {
    id: 'clinic',
    tabLabel: 'Clinic • Thrissur',
    brandName: 'Arogyam Dental',
    domain: 'arogyamdental.in',
    navItems: ['Care', 'Doctors', 'Book'],
    location: 'Swaraj Round, Thrissur',
    headline: 'Calm care. Clear bookings.',
    sub: 'Doctor schedules & patient slot requests.',
    cta: 'Book Slot',
    image: '/images/concept-clinic.jpg',
    slug: 'thrissur-dental-care-concept',
    tier: 'Business.exe • ₹2,999',
    chips: ['Timings', 'Treatments', 'Local SEO'],
  },
  {
    id: 'resort',
    tabLabel: 'Resort • Alappuzha',
    brandName: 'Backwater Breeze',
    domain: 'backwaterbreeze.in',
    navItems: ['Suites', 'Boats', 'Book'],
    location: 'Punnamada, Alappuzha',
    headline: 'Still waters, direct stays.',
    sub: 'Houseboat packages & direct WhatsApp inquiry.',
    cta: 'Check Dates',
    image: '/images/concept-resort.jpg',
    slug: 'alappuzha-backwater-resort-concept',
    tier: 'Business.exe • ₹2,999',
    chips: ['Day Cruises', 'Overnight', 'Direct Stay'],
  },
];

export function HeroVibeSection({ settings }: { settings?: SiteSettingsItem | null }) {
  const [vibe, setVibe] = useState<VibeMode>('en');
  const [activeTab, setActiveTab] = useState(0);
  const reduced = useReducedMotion();

  const showcases =
    settings?.heroShowcases && settings.heroShowcases.length > 0
      ? settings.heroShowcases
      : SHOWCASE_TABS;
  const currentDemo = showcases[activeTab] || showcases[0];

  const fallbackCopy = {
    en: {
      eyebrow: 'KERALA DIGITAL STUDIO • HOSTING & DOMAIN SEPARATE',
      headline: 'Websites & Software built for Kerala.',
      subheadline:
        'Static from ₹999 • Business ₹2,999 • E-Commerce ₹4,999 • Custom CRM ₹9,999.',
      ctaPrimary: 'Start a Project',
    },
    manglish: {
      eyebrow: 'NAADAN VIBE • GLOBAL CODE',
      headline: 'Chaya kudikkunna neram kondu business online aakkam.',
      subheadline:
        '₹999 static • ₹2,999 business • ₹4,999 store • ₹9,999 CRM. Hosting separate.',
      ctaPrimary: 'Start Cheyyam',
    },
    ml: {
      eyebrow: 'കേരളത്തിലെ ബിസിനസ്സുകൾക്കായി • ₹999 മുതൽ',
      headline: 'നിങ്ങളുടെ ബിസിനസ്സിന് സ്മാർട്ട് ഡിജിറ്റൽ മുഖം.',
      subheadline:
        '₹999 മുതൽ സ്റ്റാറ്റിക് • ₹2,999 ബിസിനസ് • ₹4,999 ഇ-കൊമേഴ്‌സ് • ₹9,999 സോഫ്റ്റ്‌വെയർ.',
      ctaPrimary: 'ഇപ്പോൾ തുടങ്ങൂ',
    },
  };

  const activeHeadline =
    vibe === 'en'
      ? fallbackCopy.en.headline
      : settings?.heroCopy?.[vibe]?.headline || fallbackCopy[vibe].headline;
  const activeSub = fallbackCopy[vibe].subheadline;
  const activeCta = settings?.heroCopy?.[vibe]?.ctaPrimary || fallbackCopy[vibe].ctaPrimary;

  return (
    <section className="relative overflow-hidden bg-[#121512] text-white border-b border-white/10">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-20 lg:px-8">
        {/* Top Row: Clay Pill Eyebrow + Tactile Language Switcher */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
          <div className="clay-pill-dark inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[11px] sm:text-xs font-mono uppercase tracking-[0.14em] text-brand-lime font-semibold self-start">
            <span className="h-2 w-2 rounded-full bg-brand-lime shadow-[0_0_8px_#C3F836]" />
            {fallbackCopy[vibe].eyebrow}
          </div>

          <div
            className="inline-flex items-center rounded-full bg-[#1C201B] border border-white/10 p-1.5 text-xs self-start sm:self-auto shadow-[inset_0_2px_6px_rgba(0,0,0,0.5)]"
            role="group"
            aria-label="Language switcher"
          >
            {(['en', 'manglish', 'ml'] as VibeMode[]).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setVibe(mode)}
                className={`rounded-full px-3.5 py-1 font-semibold transition-all ${
                  vibe === mode
                    ? 'clay-lime text-brand-void font-bold'
                    : 'text-neutral-300 hover:text-white'
                }`}
              >
                {mode === 'en' ? 'English' : mode === 'manglish' ? 'Manglish' : 'മലയാളം'}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-12 lg:grid-cols-12 items-center">
          {/* Left Concise Copy */}
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 space-y-6 min-w-0"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight leading-[1.08] text-white">
              {activeHeadline}
            </h1>

            <p className="text-sm sm:text-base text-neutral-300 leading-relaxed max-w-md">
              {activeSub}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                href="/contact"
                className="clay-lime clay-press inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-extrabold"
              >
                {activeCta}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#estimator"
                className="clay-pill-dark clay-press inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-white hover:text-brand-lime"
              >
                Estimate Build
              </a>
            </div>
          </motion.div>

          {/* Right Floating Clay-Framed Laptop Showcase */}
          <div className="lg:col-span-7 space-y-5 min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-2" role="tablist" aria-label="Kerala concept previews">
                {showcases.map((tab, idx) => {
                  const active = idx === activeTab;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveTab(idx)}
                      className={`clay-press rounded-full px-4 py-1.5 text-xs font-bold ${
                        active
                          ? 'clay-lime text-brand-void'
                          : 'clay-pill-dark text-neutral-300 hover:text-white'
                      }`}
                    >
                      {tab.tabLabel}
                    </button>
                  );
                })}
              </div>
              <Link
                href={`/work/${currentDemo.slug}`}
                className="text-xs font-mono text-brand-lime hover:underline inline-flex items-center gap-1"
              >
                Inspect Concept <ArrowRight className="h-3 w-3" />
              </Link>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentDemo.id}
                initial={reduced ? false : { opacity: 0, y: 12, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={reduced ? undefined : { opacity: 0, y: -10, scale: 0.985 }}
                transition={{ duration: 0.3, ease: [0.34, 1.56, 0.64, 1] }}
              >
                <Link href={`/work/${currentDemo.slug}`} className="block group">
                  <HighCraftLaptop
                    brandName={currentDemo.brandName}
                    domain={currentDemo.domain}
                    navItems={currentDemo.navItems}
                    tag={currentDemo.location}
                    headline={currentDemo.headline}
                    ctaLabel={currentDemo.cta}
                    image={currentDemo.image}
                    chips={currentDemo.chips}
                  />
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
