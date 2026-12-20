'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  {
    num: '01',
    title: 'Initial WhatsApp Brief',
    duration: 'Day 0 • 15 mins',
    summary:
      'Share your business name, Instagram/Google link, district, and what you want the website or software to achieve—directly on WhatsApp or our brief form.',
    deliverable: 'Clear goal alignment without lengthy forms.',
  },
  {
    num: '02',
    title: 'Scope & Estimate',
    duration: 'Same Day',
    summary:
      'We lock exact deliverables, package tier (₹999 Starter, ₹2,999 Business, ₹4,999 Store, or ₹9,999+ Custom Software), timeline, and transparent separate hosting/domain options.',
    deliverable: 'Written scope & fixed build quote.',
  },
  {
    num: '03',
    title: 'Design & Interactive Prototype',
    duration: 'Day 1–2',
    summary:
      'You review a clean mobile + desktop design system featuring your brand colors, Malayalam/English typography, and interactive layout structure before heavy build.',
    deliverable: 'Interactive staging preview link.',
  },
  {
    num: '04',
    title: 'Development',
    duration: 'Day 2–6+',
    summary:
      'Clean Next.js App Router frontend, Express MVC + MongoDB backend (when dynamic/CRM), WhatsApp CTA routing, Meta Lead webhooks, and SEO/AEO/GEO schema.',
    deliverable: 'Full coded repository & database integration.',
  },
  {
    num: '05',
    title: 'Testing & Optimisation',
    duration: 'Pre-Launch Check',
    summary:
      'Responsive verification on 375px mobile through 1440px desktop, 4G Core Web Vitals checks, JSON-LD validation, /llms.txt check, and form/WhatsApp testing.',
    deliverable: 'Verified staging sign-off.',
  },
  {
    num: '06',
    title: 'Launch & Handover',
    duration: 'Go-Live Day',
    summary:
      'Domain DNS connection, SSL activation, Google Search Console & sitemap submission, Admin CMS walkthrough, and complete ownership handover.',
    deliverable: 'Live site + credentials + source ownership.',
  },
];

export function ProcessTimeline() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !containerRef.current) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.process-step-card');
      cards.forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0.25, y: 22 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="space-y-6">
      {STEPS.map((step) => (
        <div
          key={step.num}
          className="process-step-card clay-card clay-press rounded-[30px] p-6 sm:p-8 grid gap-6 md:grid-cols-12 items-start"
        >
          <div className="md:col-span-3 flex md:flex-col justify-between gap-2">
            <span className="clay-obsidian inline-flex h-12 w-12 items-center justify-center rounded-2xl font-mono text-sm font-extrabold text-brand-lime">
              {step.num}
            </span>
            <span className="clay-pill inline-flex w-fit rounded-full px-3 py-1 text-[11px] font-mono text-brand-olive font-bold">
              {step.duration}
            </span>
          </div>

          <div className="md:col-span-6 space-y-2">
            <h2 className="text-xl sm:text-2xl font-extrabold text-brand-ink">{step.title}</h2>
            <p className="text-xs sm:text-sm text-brand-slate leading-relaxed">{step.summary}</p>
          </div>

          <div className="md:col-span-3 border-t md:border-t-0 md:border-l border-brand-border/60 pt-4 md:pt-0 md:pl-6">
            <div className="text-[11px] font-mono uppercase tracking-wider text-brand-slate font-bold">
              Output
            </div>
            <div className="mt-1.5 text-xs font-semibold text-brand-ink">{step.deliverable}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
