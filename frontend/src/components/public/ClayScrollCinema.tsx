'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';
import Link from 'next/link';
import { ArrowDown, ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SiteSettingsItem, VibeMode } from '@/lib/types';
import { LogoSpinner } from '@/components/ui/LogoSpinner';

gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = 384;
const SEQUENCE_VERSION = '3';

function padFrame(n: number): string {
  return String(n).padStart(3, '0');
}

function mapProgressToFrame(p: number, count: number): number {
  const maxIdx = Math.max(0, count - 1);
  const clamped = Math.max(0, Math.min(1, p));
  const f = (ratio: number) => ratio * maxIdx;

  if (clamped <= 0.08) {
    return (clamped / 0.08) * f(44 / 383);
  }
  if (clamped <= 0.56) {
    return f(44 / 383) + ((clamped - 0.08) / 0.48) * f(134 / 383);
  }
  if (clamped <= 0.72) {
    return f(178 / 383) + ((clamped - 0.56) / 0.16) * f(98 / 383);
  }
  return f(276 / 383) + ((clamped - 0.72) / 0.28) * f(107 / 383);
}

export function ClayScrollCinema({ settings }: { settings?: SiteSettingsItem | null }) {
  const [vibe, setVibe] = useState<VibeMode>('en');
  const [activeBeat, setActiveBeat] = useState<0 | 1 | 2 | 3>(0);
  const [progressPct, setProgressPct] = useState(0);
  const [ready, setReady] = useState(false);

  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const framesRef = useRef<Array<HTMLImageElement | null>>([]);
  const isCompactViewportRef = useRef(false);
  const currentFloatFrameRef = useRef(0);
  const scrollProgressRef = useRef(0);
  const pointerOffsetRef = useRef({ x: 0, y: 0 });
  const rafPaintRef = useRef<number | null>(null);

  const fallbackCopy = {
    en: {
      eyebrow: '01 • BEFORE GOING ONLINE',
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

  const activeHeadline = settings?.heroCopy?.[vibe]?.headline || fallbackCopy[vibe].headline;
  const activeSub = settings?.heroCopy?.[vibe]?.subheadline || fallbackCopy[vibe].subheadline;
  const activeCta = settings?.heroCopy?.[vibe]?.ctaPrimary || fallbackCopy[vibe].ctaPrimary;
  const activeEyebrow = settings?.heroCopy?.[vibe]?.badge || fallbackCopy[vibe].eyebrow;

  const findNearestLoaded = useCallback((idx: number): HTMLImageElement | null => {
    const arr = framesRef.current;
    if (arr[idx]?.complete && arr[idx]?.naturalWidth) return arr[idx];
    for (let offset = 1; offset < arr.length; offset++) {
      const lo = idx - offset;
      const hi = idx + offset;
      if (lo >= 0 && arr[lo]?.complete && arr[lo]?.naturalWidth) return arr[lo];
      if (hi < arr.length && arr[hi]?.complete && arr[hi]?.naturalWidth) return arr[hi];
    }
    return null;
  }, []);

  const drawFrame = useCallback(
    (floatIdx: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d', { alpha: false });
      if (!ctx) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cssW = canvas.clientWidth;
      const cssH = canvas.clientHeight;
      if (!cssW || !cssH) return;

      const targetW = Math.round(cssW * dpr);
      const targetH = Math.round(cssH * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      const maxIdx = TOTAL_FRAMES - 1;
      const clamped = Math.max(0, Math.min(maxIdx, floatIdx));
      const floorIdx = Math.floor(clamped);
      const ceilIdx = Math.min(maxIdx, floorIdx + 1);
      const frac = clamped - floorIdx;

      const baseImg = findNearestLoaded(floorIdx);
      const nextImg = framesRef.current[ceilIdx];

      ctx.globalAlpha = 1;
      ctx.fillStyle = '#0b0d0b';
      ctx.fillRect(0, 0, targetW, targetH);

      if (!baseImg) return;

      const p = scrollProgressRef.current;
      const compact = isCompactViewportRef.current;
      // Smooth zoom-out breathing margin toward end logo so outer green ring stays 100% inside viewport
      const zoomEase = Math.max(0, Math.min(1, (p - 0.72) / 0.24));
      const centerFactor = Math.max(0, 1 - p / 0.78);

      let drawnBox: { dx: number; dy: number; dw: number; dh: number } | null = null;

      const drawContained = (img: HTMLImageElement, alpha: number) => {
        const iw = img.naturalWidth || (compact ? 720 : 1280);
        const ih = img.naturalHeight || (compact ? 720 : 720);

        // Safe "contain" scaling preserves 100% of owner, palm, map pin & final green ring on every aspect ratio
        const containScale = Math.min(targetW / iw, targetH / ih);
        const marginMultiplier = compact
          ? 0.96 - 0.04 * zoomEase
          : 0.98 - 0.1 * zoomEase;
        const scale = containScale * marginMultiplier;

        const dw = iw * scale;
        const dh = ih * scale;

        // Slight right bias only on wide desktop screens when left copy sits visible
        const biasX = !compact ? targetW * 0.03 * centerFactor : 0;
        const px = !compact ? pointerOffsetRef.current.x * 8 * dpr * centerFactor : 0;
        const py = !compact ? pointerOffsetRef.current.y * 5 * dpr * centerFactor : 0;

        const dx = (targetW - dw) / 2 + biasX + px;
        const dy = (targetH - dh) / 2 + py;
        drawnBox = { dx, dy, dw, dh };

        ctx.globalAlpha = alpha;
        ctx.drawImage(img, dx, dy, dw, dh);
      };

      drawContained(baseImg, 1);
      if (
        ceilIdx !== floorIdx &&
        frac > 0.01 &&
        nextImg?.complete &&
        nextImg?.naturalWidth
      ) {
        drawContained(nextImg, frac);
      }
      ctx.globalAlpha = 1;

      // Seamlessly dissolve all 4 edges of the drawn image box into #0b0d0b obsidian space
      if (drawnBox) {
        const { dx, dy, dw, dh } = drawnBox as { dx: number; dy: number; dw: number; dh: number };
        const fx = dw * 0.09;
        const fy = dh * 0.1;

        const leftG = ctx.createLinearGradient(dx, 0, dx + fx, 0);
        leftG.addColorStop(0, 'rgba(11,13,11,1)');
        leftG.addColorStop(1, 'rgba(11,13,11,0)');
        ctx.fillStyle = leftG;
        ctx.fillRect(dx - 2, dy - 2, fx + 2, dh + 4);

        const rightG = ctx.createLinearGradient(dx + dw - fx, 0, dx + dw, 0);
        rightG.addColorStop(0, 'rgba(11,13,11,0)');
        rightG.addColorStop(1, 'rgba(11,13,11,1)');
        ctx.fillStyle = rightG;
        ctx.fillRect(dx + dw - fx, dy - 2, fx + 2, dh + 4);

        const topG = ctx.createLinearGradient(0, dy, 0, dy + fy);
        topG.addColorStop(0, 'rgba(11,13,11,1)');
        topG.addColorStop(1, 'rgba(11,13,11,0)');
        ctx.fillStyle = topG;
        ctx.fillRect(dx - 2, dy - 2, dw + 4, fy + 2);

        const botG = ctx.createLinearGradient(0, dy + dh - fy, 0, dy + dh);
        botG.addColorStop(0, 'rgba(11,13,11,0)');
        botG.addColorStop(1, 'rgba(11,13,11,1)');
        ctx.fillStyle = botG;
        ctx.fillRect(dx - 2, dy + dh - fy, dw + 4, fy + 2);
      }
    },
    [findNearestLoaded]
  );

  useEffect(() => {
    const compact = window.innerWidth < 1024;
    isCompactViewportRef.current = compact;
    const folder = compact ? 'mobile' : 'desktop';

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const imgs: Array<HTMLImageElement | null> = new Array(TOTAL_FRAMES).fill(null);
    framesRef.current = imgs;

    let cancelled = false;
    let paintedFirst = false;

    const loadIndex = (i: number) =>
      new Promise<void>((resolve) => {
        if (cancelled || imgs[i]) {
          resolve();
          return;
        }
        const img = new Image();
        img.decoding = 'async';
        img.onload = () => {
          imgs[i] = img;
          if (!paintedFirst && (i === 0 || i === TOTAL_FRAMES - 1)) {
            paintedFirst = true;
            setReady(true);
            drawFrame(reducedMotion ? TOTAL_FRAMES - 1 : currentFloatFrameRef.current);
          }
          resolve();
        };
        img.onerror = () => resolve();
        img.src = `/sequences/clay-hero/${folder}/frame_${padFrame(i + 1)}.webp?v=${SEQUENCE_VERSION}`;
      });

    const tier1 = Array.from(
      new Set([0, 44, 72, 116, 152, 192, 240, 288, 336, TOTAL_FRAMES - 1])
    );

    const tier2: number[] = [];
    for (let i = 0; i < TOTAL_FRAMES; i += 4) {
      if (!tier1.includes(i)) tier2.push(i);
    }

    const loadedSet = new Set([...tier1, ...tier2]);
    const tier3: number[] = [];
    for (let i = 0; i < TOTAL_FRAMES; i++) {
      if (!loadedSet.has(i)) tier3.push(i);
    }

    (async () => {
      if (reducedMotion) {
        await loadIndex(TOTAL_FRAMES - 1);
        scrollProgressRef.current = 1;
        currentFloatFrameRef.current = TOTAL_FRAMES - 1;
        setActiveBeat(3);
        setProgressPct(100);
        return;
      }

      await Promise.all(tier1.map(loadIndex));
      if (cancelled) return;
      setReady(true);
      drawFrame(currentFloatFrameRef.current);

      for (let start = 0; start < tier2.length; start += 10) {
        if (cancelled) break;
        await Promise.all(tier2.slice(start, start + 10).map(loadIndex));
      }

      for (let start = 0; start < tier3.length; start += 12) {
        if (cancelled) break;
        await Promise.all(tier3.slice(start, start + 12).map(loadIndex));
      }
    })();

    const canvasEl = canvasRef.current;
    const ro =
      canvasEl && typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            isCompactViewportRef.current = window.innerWidth < 1024;
            drawFrame(currentFloatFrameRef.current);
          })
        : null;
    if (ro && canvasEl) ro.observe(canvasEl);

    if (reducedMotion) {
      return () => {
        cancelled = true;
        ro?.disconnect();
      };
    }

    const section = sectionRef.current;
    if (!section) {
      return () => {
        cancelled = true;
        ro?.disconnect();
      };
    }

    const mm = gsap.matchMedia();
    const playhead = { progress: 0 };

    const applyProgress = (p: number) => {
      scrollProgressRef.current = p;
      const targetFrame = mapProgressToFrame(p, TOTAL_FRAMES);
      currentFloatFrameRef.current = targetFrame;
      drawFrame(targetFrame);

      setProgressPct(Math.round(p * 100));
      const nextBeat: 0 | 1 | 2 | 3 =
        p < 0.24 ? 0 : p < 0.56 ? 1 : p < 0.78 ? 2 : 3;
      setActiveBeat(nextBeat);
    };

    const pinStart = () => {
      const header = document.querySelector('header');
      const h = header ? Math.round(header.getBoundingClientRect().height) : 65;
      return `top ${h}px`;
    };

    mm.add('(min-width: 1024px)', () => {
      gsap.to(playhead, {
        progress: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: pinStart,
          end: '+=2900',
          pin: true,
          scrub: 0.55,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => applyProgress(self.progress),
        },
      });
    });

    mm.add('(max-width: 1023px)', () => {
      gsap.to(playhead, {
        progress: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: pinStart,
          end: '+=1850',
          pin: true,
          scrub: 0.45,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => applyProgress(self.progress),
        },
      });
    });

    return () => {
      cancelled = true;
      ro?.disconnect();
      mm.revert();
    };
  }, [drawFrame]);

  function handlePointerMove(e: React.PointerEvent<HTMLElement>) {
    if (isCompactViewportRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    pointerOffsetRef.current = { x: -nx, y: -ny };
    if (rafPaintRef.current) cancelAnimationFrame(rafPaintRef.current);
    rafPaintRef.current = requestAnimationFrame(() => {
      drawFrame(currentFloatFrameRef.current);
    });
  }

  function jumpToBeat(beat: 0 | 1 | 2 | 3) {
    const section = sectionRef.current;
    if (!section) return;
    const st = ScrollTrigger.getAll().find((t) => t.trigger === section);
    if (!st) return;
    const targetProgress =
      beat === 0 ? 0.01 : beat === 1 ? 0.36 : beat === 2 ? 0.65 : 0.96;
    const targetY = st.start + (st.end - st.start) * targetProgress;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  }

  const beatTitle =
    activeBeat === 0
      ? activeHeadline
      : activeBeat === 1
        ? 'Turn quiet shops into busy storefronts.'
        : 'Sip your chaya while sales roll in.';

  const beatCopy =
    activeBeat === 0
      ? activeSub
      : activeBeat === 1
        ? 'Sub-1.5s Next.js websites, Google Maps discovery & direct WhatsApp order flow built for Kerala.'
        : 'Starter ₹999 • Business SEO ₹2,999 • E-Commerce ₹4,999 • Custom CRM ₹9,999.';

  return (
    <section
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      className="relative h-[calc(100svh-65px)] min-h-[540px] max-h-[920px] w-full overflow-hidden bg-[#0b0d0b] text-white border-b border-white/10 flex flex-col justify-between"
    >
      {/* DESKTOP LAYER (>=1024px): Full-stage edge-blended canvas + compact left obsidian text column */}
      <div
        aria-hidden="true"
        className="hidden lg:block pointer-events-none absolute inset-0"
        style={{
          WebkitMaskImage:
            'radial-gradient(ellipse 96% 94% at 50% 50%, #000 84%, transparent 100%)',
          maskImage:
            'radial-gradient(ellipse 96% 94% at 50% 50%, #000 84%, transparent 100%)',
        }}
      >
        <img
          src={`/sequences/clay-hero/desktop/frame_001.webp?v=${SEQUENCE_VERSION}`}
          alt=""
          className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-200 ${
            ready ? 'opacity-0' : 'opacity-100'
          }`}
        />
      </div>

      {/* Top HUD Bar (Never overlaps visual stage) */}
      <div className="relative z-20 mx-auto w-full max-w-7xl shrink-0 px-4 pt-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          {!ready ? <LogoSpinner size="xs" tone="dark" /> : null}
          <p className="text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.16em] text-neutral-300">
            {activeBeat === 0
              ? activeEyebrow
              : activeBeat === 1
                ? '02 • FOUND ON GOOGLE & MAPS'
                : activeBeat === 2
                  ? '03 • ORDERS & WHATSAPP FLOW'
                  : '04 • MALAYALI.EXE STUDIO'}
          </p>
        </div>

        <div
          className="inline-flex items-center rounded-xl bg-white/[0.06] backdrop-blur-md border border-white/15 p-1 text-[11px] sm:text-xs"
          role="group"
          aria-label="Language switcher"
        >
          {(['en', 'manglish', 'ml'] as VibeMode[]).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setVibe(mode)}
              className={`rounded-lg px-2.5 py-1 font-semibold transition-colors ${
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

      {/* SHARED INTERACTIVE CANVAS STAGE
          - On <1024px (Phones & Portrait Tablets): Clean centered dedicated stage between Top HUD & Bottom Dock (0% text overlap)
          - On >=1024px (Desktop): Full-screen backdrop beneath compact left column */}
      <div className="relative flex-1 min-h-0 w-full flex items-center justify-center lg:static lg:flex-none">
        <div
          className="relative h-full w-full lg:absolute lg:inset-0"
          style={{
            WebkitMaskImage:
              'radial-gradient(ellipse 96% 94% at 50% 50%, #000 84%, transparent 100%)',
            maskImage:
              'radial-gradient(ellipse 96% 94% at 50% 50%, #000 84%, transparent 100%)',
          }}
        >
          <img
            src={`/sequences/clay-hero/mobile/frame_001.webp?v=${SEQUENCE_VERSION}`}
            alt=""
            aria-hidden="true"
            className={`lg:hidden pointer-events-none absolute inset-0 h-full w-full object-contain transition-opacity duration-200 ${
              ready ? 'opacity-0' : 'opacity-100'
            }`}
          />
          <canvas
            ref={canvasRef}
            aria-label="Interactive clay animation showing a Kerala shop owner growing from zero sales to booming online orders with Malayali.exe"
            className="absolute inset-0 h-full w-full block"
          />
        </div>

        {/* Left edge vignette ONLY on Desktop Beats 0-2 so compact left text pops over empty dark ground */}
        <div
          aria-hidden="true"
          className={`hidden lg:block pointer-events-none absolute inset-0 transition-opacity duration-500 ${
            activeBeat === 3
              ? 'opacity-0'
              : 'opacity-100 bg-[linear-gradient(90deg,rgba(11,13,11,0.90)_0%,rgba(11,13,11,0.52)_28%,rgba(11,13,11,0)_44%)]'
          }`}
        />
      </div>

      {/* EDITORIAL STORY OVERLAY + BOTTOM SCRUBBER DOCK */}
      <div className="relative z-20 mx-auto w-full max-w-7xl shrink-0 px-4 pb-4 pt-2 sm:px-6 lg:px-8 lg:flex-1 lg:flex lg:flex-col lg:justify-center lg:pb-8 lg:pointer-events-none">
        {/* Desktop compact left column (strictly inside left 32% empty zone; fades out cleanly on Beat 3 center zoom)
            Mobile/Tablet clean compact bottom panel below the visual frame */}
        <div
          className={`transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] lg:pointer-events-auto lg:max-w-[360px] xl:max-w-[410px] ${
            activeBeat === 3
              ? 'lg:opacity-0 lg:-translate-x-4 lg:pointer-events-none'
              : 'lg:opacity-100 lg:translate-x-0'
          }`}
        >
          {activeBeat === 3 ? (
            <div className="lg:hidden pb-1 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-mono text-neutral-300">
                Ready across Kerala.
              </span>
              <a
                href="#estimator"
                className="clay-lime clay-press inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-extrabold"
              >
                Calculate Build Scope <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          ) : (
            <div className="space-y-2.5 sm:space-y-3.5">
              {activeBeat === 0 ? (
                <h1 className="text-xl sm:text-3xl lg:text-[34px] xl:text-[42px] font-extrabold tracking-tight leading-[1.12] text-white">
                  {beatTitle}
                </h1>
              ) : (
                <h2 className="text-xl sm:text-3xl lg:text-[34px] xl:text-[42px] font-extrabold tracking-tight leading-[1.12] text-white">
                  {beatTitle}
                </h2>
              )}

              <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed max-w-[360px] line-clamp-2 sm:line-clamp-none">
                {beatCopy}
              </p>

              <div className="pt-1 flex flex-wrap items-center gap-2.5">
                <Link
                  href={activeBeat === 1 ? '/work' : activeBeat === 2 ? '#estimator' : '/contact'}
                  className="clay-lime clay-press inline-flex items-center gap-1.5 rounded-2xl px-4 py-2.5 sm:px-5 sm:py-3 text-xs sm:text-sm font-extrabold"
                >
                  {activeBeat === 0
                    ? activeCta
                    : activeBeat === 1
                      ? 'Explore Concepts'
                      : 'Calculate Scope'}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <a
                  href={activeBeat === 0 ? '#estimator' : activeBeat === 1 ? '/process' : '#services'}
                  className="clay-btn-secondary-dark clay-press inline-flex items-center gap-1.5 rounded-2xl px-4 py-2.5 sm:px-4 sm:py-3 text-xs sm:text-sm font-semibold hover:text-brand-lime"
                >
                  {activeBeat === 0
                    ? 'Estimate Build'
                    : activeBeat === 1
                      ? '6-Step Process'
                      : 'Packages'}
                </a>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Scrubber Pills (Clears floating WhatsApp Us button on both mobile & desktop) */}
        <div className="mt-3 pt-2 border-t border-white/10 lg:border-none lg:mt-0 lg:pt-0 lg:absolute lg:bottom-6 lg:left-8 lg:right-8 flex flex-wrap items-center justify-between gap-2 pr-14 sm:pr-44 lg:pr-44 lg:pointer-events-auto">
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            {[
              { id: 0 as const, label: '01 No Sales' },
              { id: 1 as const, label: '02 Go Live' },
              { id: 2 as const, label: '03 Happy' },
              { id: 3 as const, label: '04 മലയാളി.exe' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => jumpToBeat(item.id)}
                className={`rounded-full px-2.5 py-1 text-[10px] sm:text-[11px] font-mono transition-colors border ${
                  activeBeat === item.id
                    ? 'bg-brand-lime text-brand-void border-brand-lime font-bold'
                    : 'bg-black/60 text-neutral-300 border-white/15 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="hidden sm:flex items-center gap-3 text-[11px] font-mono text-neutral-400">
            {activeBeat === 3 ? (
              <a
                href="#services"
                className="clay-lime clay-press inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-extrabold"
              >
                See Packages <ArrowDown className="h-3.5 w-3.5" />
              </a>
            ) : (
              <div className="flex items-center gap-3">
                <div className="h-1.5 w-24 rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-brand-lime transition-all duration-150"
                    style={{ width: `${Math.max(8, progressPct)}%` }}
                  />
                </div>
                <span className="inline-flex items-center gap-1 text-neutral-300">
                  Scroll story <ArrowDown className="h-3 w-3 text-brand-lime" />
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
