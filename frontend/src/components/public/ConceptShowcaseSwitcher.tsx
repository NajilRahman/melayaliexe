'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { HeroShowcaseTab } from '@/lib/types';
import { HighCraftLaptop } from './DeviceMockups';

const FALLBACK_SHOWCASES: HeroShowcaseTab[] = [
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

export function ConceptShowcaseSwitcher({
  showcases,
}: {
  showcases?: HeroShowcaseTab[];
}) {
  const [activeTab, setActiveTab] = useState(0);
  const reduced = useReducedMotion();

  const items = showcases && showcases.length > 0 ? showcases : FALLBACK_SHOWCASES;
  const currentDemo = items[activeTab] || items[0];

  return (
    <div className="clay-obsidian rounded-[32px] p-5 sm:p-8 text-white mb-10">
      <div className="grid gap-8 lg:grid-cols-12 items-center">
        <div className="lg:col-span-5 space-y-5 min-w-0">
          <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-brand-lime font-semibold">
            Interactive Industry Switcher
          </div>
          <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-snug">
            {currentDemo.headline}
          </h3>
          <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
            {currentDemo.sub}
          </p>

          <div
            className="inline-flex flex-wrap items-center rounded-xl bg-white/[0.06] border border-white/10 p-1"
            role="tablist"
            aria-label="Kerala concept previews"
          >
            {items.map((tab, idx) => {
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

          <div className="pt-1 flex flex-wrap items-center gap-4 text-xs font-mono">
            <span className="text-brand-lime font-bold">{currentDemo.tier}</span>
            <Link
              href={`/work/${currentDemo.slug}`}
              className="text-neutral-200 hover:text-brand-lime inline-flex items-center gap-1 font-semibold"
            >
              Inspect Concept <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-7 min-w-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentDemo.id}
              initial={reduced ? false : { opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduced ? undefined : { opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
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
  );
}
