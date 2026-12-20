'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface StoryChapter {
  num: string;
  tag: string;
  title: string;
  subtitle: string;
  tier: string;
  image: string;
  metric: string;
}

const STORY_CHAPTERS: StoryChapter[] = [
  {
    num: '01',
    tag: 'Chaya Brief',
    title: 'One WhatsApp message kicks it off.',
    subtitle: 'Share your shop link or idea. Fixed build scope locked before writing code.',
    tier: 'Starter.exe • ₹999',
    image: '/images/studio-desk.jpg',
    metric: '1–3 Day Launch',
  },
  {
    num: '02',
    tag: 'Local Discovery',
    title: 'Built to show up when Kerala searches.',
    subtitle: 'Fast Next.js pages structured with schema for Google Maps, Search & ChatGPT.',
    tier: 'Business.exe • ₹2,999',
    image: '/images/concept-cafe.jpg',
    metric: 'SEO + AEO + GEO',
  },
  {
    num: '03',
    tag: 'Zero Commission Store',
    title: 'Sell direct via Razorpay UPI & WhatsApp.',
    subtitle: 'Keep 100% margin on every Kerala & GCC order with clean mobile checkout.',
    tier: 'Commerce.exe • ₹4,999',
    image: '/images/concept-spice.jpg',
    metric: 'Direct UPI Checkout',
  },
  {
    num: '04',
    tag: 'Live CRM Sync',
    title: 'Every Meta Ad & inquiry caught live.',
    subtitle: 'Custom webhooks, IST timestamps, and one-tap WhatsApp replies in Admin.',
    tier: 'Software.exe • ₹9,999',
    image: '/images/concept-crm.jpg',
    metric: 'Real-Time Pipeline',
  },
];

export function ClayStoryScroller() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const frameRefs = useRef<Array<HTMLDivElement | null>>([]);
  const imgRefs = useRef<Array<HTMLImageElement | null>>([]);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const total = STORY_CHAPTERS.length;

      // Prepare stacked layers cleanly
      frameRefs.current.forEach((el, idx) => {
        if (!el) return;
        gsap.set(el, {
          opacity: idx === 0 ? 1 : 0,
          scale: idx === 0 ? 1 : 1.06,
          zIndex: idx === 0 ? 2 : 1,
        });
      });

      imgRefs.current.forEach((img, idx) => {
        if (!img) return;
        gsap.set(img, { scale: idx === 0 ? 1 : 1.08 });
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 76px',
          end: '+=2100',
          pin: true,
          scrub: 0.75,
          anticipatePin: 1,
          onUpdate: (self) => {
            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleY(${self.progress})`;
            }
            const nextIdx = Math.min(
              total - 1,
              Math.floor(self.progress * total * 0.999)
            );
            setActiveIndex((prev) => (prev !== nextIdx ? nextIdx : prev));
          },
        },
      });

      triggerRef.current = tl.scrollTrigger || null;

      // Continuous cinema-like camera pan/zoom and chapter morphs across scrub 0 -> 1
      for (let i = 0; i < total; i++) {
        const img = imgRefs.current[i];
        const frame = frameRefs.current[i];
        if (!frame) continue;

        if (i < total - 1) {
          const nextFrame = frameRefs.current[i + 1];
          const nextImg = imgRefs.current[i + 1];

          // Camera slow dolly zoom on current clay diorama
          if (img) {
            tl.to(img, { scale: 1.08, duration: 1, ease: 'none' }, i);
          }

          // Smooth cross-dissolve + gentle depth scale to next scene
          tl.to(
            frame,
            { opacity: 0, scale: 0.96, duration: 0.45, ease: 'power2.inOut' },
            i + 0.65
          );
          if (nextFrame) {
            tl.fromTo(
              nextFrame,
              { opacity: 0, scale: 1.05, zIndex: i + 3 },
              { opacity: 1, scale: 1, duration: 0.45, ease: 'power2.out' },
              i + 0.65
            );
          }
          if (nextImg) {
            tl.fromTo(
              nextImg,
              { scale: 1.08 },
              { scale: 1, duration: 0.85, ease: 'none' },
              i + 0.65
            );
          }
        } else if (img) {
          tl.to(img, { scale: 1.06, duration: 1, ease: 'none' }, i);
        }
      }
    });

    return () => {
      triggerRef.current = null;
      mm.revert();
    };
  }, []);

  function jumpToChapter(idx: number) {
    setActiveIndex(idx);
    const st = triggerRef.current;
    if (st) {
      const targetProgress = (idx + 0.15) / STORY_CHAPTERS.length;
      const targetY = st.start + (st.end - st.start) * targetProgress;
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  }

  const current = STORY_CHAPTERS[activeIndex] || STORY_CHAPTERS[0];

  return (
    <section
      ref={sectionRef}
      className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"
      aria-label="Interactive Kerala Build Story"
    >
      <div className="clay-obsidian rounded-[36px] text-white p-5 sm:p-8 lg:p-10">
        {/* Header Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
          <div>
            <div className="clay-pill-dark inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-[11px] font-mono uppercase tracking-wider text-brand-lime font-bold">
              <span className="h-2 w-2 rounded-full bg-brand-lime animate-pulse" />
              SCROLL STORY • SCROLL DOWN LIKE A FILM
            </div>
            <h2 className="mt-2.5 text-2xl sm:text-3xl font-extrabold tracking-tight">
              From morning chaya to live Kerala software.
            </h2>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            {STORY_CHAPTERS.map((ch, idx) => (
              <button
                key={ch.num}
                type="button"
                onClick={() => jumpToChapter(idx)}
                className={`clay-press h-8 px-3 rounded-full font-mono text-xs font-bold transition-all ${
                  idx === activeIndex
                    ? 'clay-lime'
                    : 'clay-pill-dark text-neutral-400 hover:text-white'
                }`}
              >
                {ch.num}
              </button>
            ))}
          </div>
        </div>

        {/* Main Pinned Split Stage */}
        <div className="mt-7 grid gap-8 lg:grid-cols-12 items-center">
          {/* Left Timeline Chapters + Continuous Scrub Spine */}
          <div className="lg:col-span-5 relative pl-6 space-y-3">
            <div className="hidden lg:block absolute left-1.5 top-2 bottom-2 w-1 rounded-full bg-white/10 overflow-hidden">
              <div
                ref={progressBarRef}
                className="w-full h-full origin-top bg-brand-lime"
                style={{ transform: 'scaleY(0)' }}
              />
            </div>

            {STORY_CHAPTERS.map((chapter, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={chapter.num}
                  type="button"
                  onClick={() => jumpToChapter(idx)}
                  className={`w-full text-left rounded-[22px] p-4 transition-all ${
                    active
                      ? 'bg-white/10 border border-brand-lime/40 shadow-[0_12px_28px_rgba(0,0,0,0.35),inset_0_1px_2px_rgba(255,255,255,0.2)]'
                      : 'opacity-60 hover:opacity-90 border border-transparent'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                    <span className={active ? 'text-brand-lime font-bold' : 'text-neutral-400'}>
                      {chapter.num} // {chapter.tag}
                    </span>
                    <span className="text-neutral-300">{chapter.tier}</span>
                  </div>
                  <div className="mt-1 text-sm sm:text-base font-extrabold text-white">
                    {chapter.title}
                  </div>
                  {active && (
                    <p className="mt-1 text-xs text-neutral-300 leading-relaxed">
                      {chapter.subtitle}
                    </p>
                  )}
                </button>
              );
            })}
          </div>

          {/* Right Cinema Clay Diorama Frame */}
          <div className="lg:col-span-7">
            <div className="relative aspect-[16/10] w-full rounded-[28px] overflow-hidden border-2 border-white/15 bg-[#1B1E1A] shadow-[0_24px_48px_rgba(0,0,0,0.55)]">
              {STORY_CHAPTERS.map((ch, idx) => (
                <div
                  key={ch.num}
                  ref={(el) => {
                    frameRefs.current[idx] = el;
                  }}
                  className={`absolute inset-0 ${
                    idx === activeIndex ? 'opacity-100 z-10' : 'opacity-0 lg:opacity-100 z-0'
                  }`}
                >
                  <img
                    ref={(el) => {
                      imgRefs.current[idx] = el;
                    }}
                    src={ch.image}
                    alt={ch.title}
                    className="w-full h-full object-cover will-change-transform"
                  />
                </div>
              ))}

              {/* Subtle Bottom Caption Pill Inside Frame */}
              <div className="absolute inset-x-4 bottom-4 z-20 flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-[#111311]/85 backdrop-blur-md border border-white/15 px-4 py-2.5">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="clay-lime rounded-full px-2.5 py-0.5 font-mono text-[10px] font-extrabold shrink-0">
                    SCENE {current.num}
                  </span>
                  <span className="text-xs font-bold text-white truncate">{current.metric}</span>
                </div>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1 text-[11px] font-mono font-bold text-brand-lime hover:underline shrink-0"
                >
                  Start Similar <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
