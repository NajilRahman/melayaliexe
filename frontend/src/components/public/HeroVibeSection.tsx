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
    tabLabel: 'Cafe',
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
    tabLabel: 'Clinic',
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
    tabLabel: 'Resort',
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
      eyebrow: 'KERALA WEB & SOFTWARE STUDIO',
      headline: 'Websites & Software built for Kerala.',
      subheadline:
        'Static from ₹999 • Business ₹2,999 • Store ₹4,999 • Software ₹9,999. Hosting separate.',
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
      eyebrow: 'കേരളത്തിലെ ബിസിനസ്സുകൾക്കായി',
      headline: 'നിങ്ങളുടെ ബിസിനസ്സിന് സ്മാർട്ട് ഡിജിറ്റൽ മുഖം.',
      subheadline:
        '₹999 മുതൽ സ്റ്റാറ്റിക് • ₹2,999 ബിസിനസ് • ₹4,999 ഇ-കൊമേഴ്‌സ് • ₹9,999 സോഫ്റ്റ്‌വെയർ.',
      ctaPrimary: 'ഇപ്പോൾ തുടങ്ങൂ',
    },
  };

  const activeEyebrow = settings?.heroCopy?.[vibe]?.badge || fallbackCopy[vibe].eyebrow;
  const activeHeadline = settings?.heroCopy?.[vibe]?.headline || fallbackCopy[vibe].headline;
  const activeSub = settings?.heroCopy?.[vibe]?.subheadline || fallbackCopy[vibe].subheadline;
  const activeCta = settings?.heroCopy?.[vibe]?.ctaPrimary || fallbackCopy[vibe].ctaPrimary;

  return (
    <section className="relative overflow-hidden bg-[#141714] text-white border-b border-white/10">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-18 lg:px-8">
        {/* Clean Minimal Eyebrow Text (No pill bubble, no pulsing dot) + Compact Segmented Language Control */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8 sm:mb-10">
          <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-neutral-400">
            {activeEyebrow}
          </p>

          <div
            className="inline-flex items-center rounded-xl bg-white/[0.06] border border-white/10 p-1 text-xs"
            role="group"
            aria-label="Language switcher"
          >
            {(['en', 'manglish', 'ml'] as VibeMode[]).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setVibe(mode)}
                className={`rounded-lg px-3 py-1 font-semibold transition-colors ${
                  vibe === mode
                    ? 'bg-brand-lime text-brand-void font-bold'
                    : 'text-neutral-300 hover:text-white'
                }`}
              >
                {mode === 'en' ? 'English' : mode === 'manglish' ? 'Manglish' : 'മലയാളം'}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-10 lg:grid-cols-12 items-center">
          {/* Left Copy Flying Smoothly Into Position */}
          <motion.div
            initial={reduced ? false : { opacity: 0, x: -24, rotateY: 6 }}
            animate={{ opacity: 1, x: 0, rotateY: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformPerspective: 1000 }}
            className="lg:col-span-5 space-y-5 min-w-0"
          >
            <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight leading-[1.08] text-white">
              {activeHeadline}
            </h1>

            <p className="text-sm sm:text-base text-neutral-300 leading-relaxed max-w-md">
              {activeSub}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/contact"
                className="clay-lime clay-press inline-flex items-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-extrabold"
              >
                {activeCta}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#estimator"
                className="clay-btn-secondary-dark clay-press inline-flex items-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-semibold hover:text-brand-lime"
              >
                Estimate Build
              </a>
            </div>
          </motion.div>

          {/* Right Open-Stage Laptop Hardware + Compact Segmented Tab Track */}
          <motion.div
            initial={reduced ? false : { opacity: 0, x: 28, y: 14, rotateX: 8 }}
            animate={{ opacity: 1, x: 0, y: 0, rotateX: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformPerspective: 1100 }}
            className="lg:col-span-7 space-y-4 min-w-0"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div
                className="inline-flex items-center rounded-xl bg-white/[0.06] border border-white/10 p-1"
                role="tablist"
                aria-label="Kerala concept previews"
              >
                {showcases.map((tab, idx) => {
                  const active = idx === activeTab;
                  const shortLabel = tab.tabLabel.split('•')[0]?.trim() || tab.tabLabel;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveTab(idx)}
                      className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                        active
                          ? 'bg-brand-lime text-brand-void font-bold'
                          : 'text-neutral-300 hover:text-white'
                      }`}
                    >
                      {shortLabel}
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
                initial={reduced ? false : { opacity: 0, y: 14, rotateX: 6, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
                exit={reduced ? undefined : { opacity: 0, y: -12, scale: 0.97 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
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
          </motion.div>
        </div>
      </div>
    </section>
  );
}
