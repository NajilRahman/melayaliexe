'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ProcessStepItem } from '@/lib/types';

gsap.registerPlugin(ScrollTrigger);

const FALLBACK_STEPS = [
  {
    stepNumber: '01',
    title: 'Initial WhatsApp Brief',
    duration: 'Day 0 • 15 mins',
    summary:
      'Share your business name, Instagram or Google link, district, and goal directly on WhatsApp or our brief form.',
    deliverable: 'Clear goal alignment without lengthy questionnaires.',
  },
  {
    stepNumber: '02',
    title: 'Scope & Estimate',
    duration: 'Same Day',
    summary:
      'Lock exact deliverables, package tier (₹999 Starter, ₹2,999 Business, ₹4,999 Store, or ₹9,999+ Software), timeline, and hosting notes.',
    deliverable: 'Written scope and fixed build quote.',
  },
  {
    stepNumber: '03',
    title: 'Design & Interactive Prototype',
    duration: 'Day 1–2',
    summary:
      'Review a mobile + desktop layout featuring your brand colors, English/Malayalam type, and interactive structure.',
    deliverable: 'Interactive staging preview link.',
  },
  {
    stepNumber: '04',
    title: 'Development',
    duration: 'Day 2–6+',
    summary:
      'Clean Next.js frontend, Express MVC + MongoDB backend, WhatsApp CTA routing, Meta webhooks, and local SEO schema.',
    deliverable: 'Full coded repository and database setup.',
  },
  {
    stepNumber: '05',
    title: 'Testing & Optimisation',
    duration: 'Pre-Launch',
    summary:
      'Verify 375px mobile through 1440px desktop layouts, 4G load speeds, structured data, and live inquiry routing.',
    deliverable: 'Verified staging sign-off.',
  },
  {
    stepNumber: '06',
    title: 'Launch & Handover',
    duration: 'Go-Live Day',
    summary:
      'Domain DNS setup, SSL activation, Search Console sitemap indexing, Admin walkthrough, and complete ownership transfer.',
    deliverable: 'Live site, credentials, and source ownership.',
  },
];

export function ProcessTimeline({ steps }: { steps?: ProcessStepItem[] } = {}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const displaySteps = steps && steps.length > 0 ? steps : FALLBACK_STEPS;

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !containerRef.current) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.process-step-card');
      cards.forEach((card, i) => {
        gsap.fromTo(
          card,
          {
            opacity: 0,
            y: 34,
            x: i % 2 === 0 ? -24 : 24,
            rotationX: 10,
            scale: 0.96,
            transformPerspective: 1000,
          },
          {
            opacity: 1,
            y: 0,
            x: 0,
            rotationX: 0,
            scale: 1,
            duration: 0.65,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: card,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="space-y-6 perspective-stage">
      {displaySteps.map((step, idx) => (
        <div
          key={'_id' in step && typeof step._id === 'string' ? step._id : `${step.stepNumber}-${idx}`}
          className="process-step-card clay-card rounded-[28px] p-6 sm:p-8 grid gap-6 md:grid-cols-12 items-start"
        >
          <div className="md:col-span-3 flex md:flex-col justify-between gap-2">
            <span className="text-3xl sm:text-4xl font-extrabold font-mono text-brand-ink">
              {step.stepNumber}
            </span>
            <span className="text-xs font-mono text-brand-olive font-bold">{step.duration}</span>
          </div>

          <div className="md:col-span-6 space-y-2">
            <h2 className="text-xl sm:text-2xl font-extrabold text-brand-ink">{step.title}</h2>
            <p className="text-xs sm:text-sm text-brand-slate leading-relaxed">{step.summary}</p>
          </div>

          <div className="md:col-span-3 border-t md:border-t-0 md:border-l border-brand-border/60 pt-4 md:pt-0 md:pl-6">
            <div className="text-[11px] font-mono uppercase tracking-wider text-brand-slate font-bold">
              Deliverable
            </div>
            <div className="mt-1.5 text-xs font-semibold text-brand-ink">{step.deliverable}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
