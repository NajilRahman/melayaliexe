'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SpatialCardItem } from '@/lib/types';

gsap.registerPlugin(ScrollTrigger);

const DEFAULT_SPATIAL_CARDS: SpatialCardItem[] = [
  {
    step: '01',
    title: 'Chaya Brief',
    desc: '15-minute scope lock on WhatsApp.',
    rate: 'Starter • ₹999',
    image: '/images/studio-desk.jpg',
    href: '/process',
  },
  {
    step: '02',
    title: 'Google & AI Search',
    desc: 'Fast Next.js pages built to be found.',
    rate: 'Business • ₹2,999',
    image: '/images/concept-cafe.jpg',
    href: '/services/seo-visibility',
  },
  {
    step: '03',
    title: 'Direct UPI Store',
    desc: 'Zero-commission D2C storefront.',
    rate: 'Commerce • ₹4,999',
    image: '/images/concept-spice.jpg',
    href: '/work/malabar-spice-d2c-concept',
  },
  {
    step: '04',
    title: 'Live Lead CRM',
    desc: 'Meta ad webhooks + IST tracking.',
    rate: 'Software • ₹9,999',
    image: '/images/concept-crm.jpg',
    href: '/work/malayali-crm-meta-automation-concept',
  },
];

export function SpatialClayAssembly({
  eyebrow = 'BUILD JOURNEY',
  headline = 'Modular clay architecture that comes together fast.',
  subtitle = 'From your first message to live search ranking, payments, and lead automation.',
  cards: customCards,
}: {
  eyebrow?: string;
  headline?: string;
  subtitle?: string;
  cards?: SpatialCardItem[];
} = {}) {
  const displayCards =
    customCards && customCards.length > 0 ? customCards.slice(0, 4) : DEFAULT_SPATIAL_CARDS;
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const cardsRef = useRef<Array<HTMLAnchorElement | null>>([]);
  const headerRef = useRef<HTMLDivElement | null>(null);
  const scrubTrackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();

    // Desktop: True 3D Dispersed -> Assembled Scroll-Scrubbed Flight
    mm.add('(min-width: 1024px)', () => {
      const cards = cardsRef.current.filter(Boolean) as HTMLAnchorElement[];
      if (cards.length !== 4) return;

      const dispersedOffsets = [
        { x: -170, y: 140, z: -260, rx: 22, ry: 26, rz: -9, scale: 0.78 },
        { x: -65, y: -155, z: -340, rx: -20, ry: 15, rz: 7, scale: 0.72 },
        { x: 65, y: 170, z: -380, rx: 24, ry: -16, rz: -7, scale: 0.72 },
        { x: 170, y: -135, z: -260, rx: -18, ry: -26, rz: 9, scale: 0.78 },
      ];

      cards.forEach((card, i) => {
        const d = dispersedOffsets[i];
        gsap.set(card, {
          x: d.x,
          y: d.y,
          z: d.z,
          rotationX: d.rx,
          rotationY: d.ry,
          rotationZ: d.rz,
          scale: d.scale,
          opacity: 0.18,
          transformPerspective: 1300,
        });
      });

      if (headerRef.current) {
        gsap.set(headerRef.current, { y: 28, opacity: 0.65, scale: 0.96 });
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stage,
          start: 'top 74px',
          end: '+=1650',
          pin: true,
          scrub: 0.85,
          anticipatePin: 1,
          onUpdate: (self) => {
            if (scrubTrackRef.current) {
              scrubTrackRef.current.style.transform = `scaleX(${self.progress})`;
            }
          },
        },
      });

      if (headerRef.current) {
        tl.to(headerRef.current, { y: 0, opacity: 1, scale: 1, duration: 0.35, ease: 'power2.out' }, 0);
      }

      // Fly each 3D clay module into assembled grid formation smoothly
      cards.forEach((card, i) => {
        tl.to(
          card,
          {
            x: 0,
            y: 0,
            z: 0,
            rotationX: 0,
            rotationY: 0,
            rotationZ: 0,
            scale: 1,
            opacity: 1,
            duration: 0.75,
            ease: 'power3.out',
          },
          i * 0.06
        );
      });

      // Gentle Z-lift settle breath after assembly
      tl.to(
        cards,
        {
          y: -8,
          scale: 1.015,
          duration: 0.35,
          stagger: 0.03,
          ease: 'power1.inOut',
        },
        0.78
      );
    });

    // Mobile & Tablet: Natural non-pinning 3D fly-in per card without trapping vertical scroll
    mm.add('(max-width: 1023px)', () => {
      const cards = cardsRef.current.filter(Boolean) as HTMLAnchorElement[];
      cards.forEach((card, i) => {
        gsap.fromTo(
          card,
          {
            opacity: 0,
            y: 34,
            x: i % 2 === 0 ? -24 : 24,
            rotationX: 14,
            scale: 0.93,
            transformPerspective: 1000,
          },
          {
            opacity: 1,
            y: 0,
            x: 0,
            rotationX: 0,
            scale: 1,
            duration: 0.7,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: card,
              start: 'top 88%',
              once: true,
            },
          }
        );
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-16 lg:py-8 overflow-x-clip"
      aria-label="Spatial Build Workflow Assembly"
    >
      <div
        ref={stageRef}
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 lg:min-h-[82vh] flex flex-col justify-center perspective-stage"
      >
        <div ref={headerRef} className="max-w-2xl mb-8 lg:mb-12">
          <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-brand-olive font-bold">
            {eyebrow}
          </div>
          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-brand-ink leading-tight">
            {headline}
          </h2>
          <p className="mt-2 text-sm text-brand-slate">{subtitle}</p>

          <div className="hidden lg:block mt-4 h-[2px] w-40 rounded-full bg-brand-border overflow-hidden">
            <div
              ref={scrubTrackRef}
              className="h-full w-full origin-left bg-brand-olive"
              style={{ transform: 'scaleX(0)' }}
            />
          </div>
        </div>

        {/* Open 3D Spatial Cards Grid (Zero outer dark container box) */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 preserve-3d">
          {displayCards.map((card, i) => (
            <Link
              key={`${card.step}-${i}`}
              href={card.href}
              ref={(el) => {
                cardsRef.current[i] = el;
              }}
              className="group clay-card clay-press rounded-[28px] p-3.5 flex flex-col justify-between preserve-3d will-change-transform"
            >
              <div>
                <div className="clay-stage rounded-[20px] overflow-hidden aspect-[16/10]">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="px-1.5 pt-4 pb-2 space-y-1.5">
                  <div className="flex items-center justify-between text-[11px] font-mono text-brand-olive font-bold">
                    <span>{card.step}</span>
                    <span>{card.rate}</span>
                  </div>
                  <h3 className="text-lg font-extrabold text-brand-ink group-hover:text-brand-olive transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-xs text-brand-slate leading-relaxed">{card.desc}</p>
                </div>
              </div>

              <div className="px-1.5 pt-3 mt-2 border-t border-brand-border/50 flex items-center justify-between text-xs font-bold text-brand-ink group-hover:text-brand-olive">
                <span>Explore stage</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
