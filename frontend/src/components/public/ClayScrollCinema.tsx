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
const SEQUENCE_VERSION = '4';

type DeviceAspect = 'mobile' | 'desktop' | 'ultrawide';

function padFrame(n: number): string {
  return String(n).padStart(3, '0');
}

function pickAspectFolder(w: number, h: number): DeviceAspect {
  const ratio = w / Math.max(1, h - 60);
  if (ratio < 0.9) return 'mobile';
  if (ratio >= 1.92) return 'ultrawide';
  return 'desktop';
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
  const [showScrollHint, setShowScrollHint] = useState(true);
  const [ready, setReady] = useState(false);

  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const framesRef = useRef<Array<HTMLImageElement | null>>([]);
  const aspectModeRef = useRef<DeviceAspect>('desktop');
  const currentFloatFrameRef = useRef(0);
  const scrollProgressRef = useRef(0);

  const fallbackHeadline = {
    en: 'Websites & Software built for Kerala.',
    manglish: 'Chaya neram kondu business online.',
    ml: 'നിങ്ങളുടെ ബിസിനസ്സിന് ഡിജിറ്റൽ മുഖം.',
  };

  const activeHeadline = settings?.heroCopy?.[vibe]?.headline || fallbackHeadline[vibe];
  const activeCta = settings?.heroCopy?.[vibe]?.ctaPrimary || 'Start a Project';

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
      ctx.fillStyle = '#090b09';
      ctx.fillRect(0, 0, targetW, targetH);

      if (!baseImg) return;

      const mode = aspectModeRef.current;
      const p = scrollProgressRef.current;
      const zoomEase = Math.max(0, Math.min(1, (p - 0.72) / 0.24));

      const drawFullScreen = (img: HTMLImageElement, alpha: number) => {
        const iw = img.naturalWidth || (mode === 'mobile' ? 720 : mode === 'ultrawide' ? 1920 : 1280);
        const ih = img.naturalHeight || (mode === 'mobile' ? 1280 : mode === 'ultrawide' ? 810 : 720);

        const viewAspect = targetW / targetH;
        const imgAspect = iw / ih;
        const ratioDiff = Math.abs(viewAspect - imgAspect) / imgAspect;

        const coverScale = Math.max(targetW / iw, targetH / ih);
        const containScale = Math.min(targetW / iw, targetH / ih);

        // Full-bleed edge-to-edge on matched devices; slight safe guard on tall finale ring or unusual windows
        let scale = ratioDiff < 0.3 ? coverScale : containScale;
        if (mode === 'desktop' && zoomEase > 0) {
          // Ensure outer glowing ring on 16:9 laptops/desktops always stays inside vertical height
          scale = Math.min(scale, (targetH / ih) * 0.98);
        }

        const dw = iw * scale;
        const dh = ih * scale;
        const dx = (targetW - dw) / 2;
        const dy = (targetH - dh) / 2;

        ctx.globalAlpha = alpha;
        ctx.drawImage(img, dx, dy, dw, dh);
      };

      drawFullScreen(baseImg, 1);
      if (
        ceilIdx !== floorIdx &&
        frac > 0.01 &&
        nextImg?.complete &&
        nextImg?.naturalWidth
      ) {
        drawFullScreen(nextImg, frac);
      }
      ctx.globalAlpha = 1;
    },
    [findNearestLoaded]
  );

  useEffect(() => {
    const mode = pickAspectFolder(window.innerWidth, window.innerHeight);
    aspectModeRef.current = mode;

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
        img.src = `/sequences/clay-hero/${mode}/frame_${padFrame(i + 1)}.webp?v=${SEQUENCE_VERSION}`;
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
        setShowScrollHint(false);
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

      if (p > 0.04) setShowScrollHint(false);
      else setShowScrollHint(true);

      const nextBeat: 0 | 1 | 2 | 3 =
        p < 0.24 ? 0 : p < 0.56 ? 1 : p < 0.76 ? 2 : 3;
      setActiveBeat(nextBeat);
    };

    const pinStart = () => {
      const header = document.querySelector('header');
      const h = header ? Math.round(header.getBoundingClientRect().height) : 60;
      return `top ${h}px`;
    };

    mm.add('(min-width: 768px)', () => {
      gsap.to(playhead, {
        progress: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: pinStart,
          end: '+=2700',
          pin: true,
          scrub: 0.55,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => applyProgress(self.progress),
        },
      });
    });

    mm.add('(max-width: 767px)', () => {
      gsap.to(playhead, {
        progress: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: pinStart,
          end: '+=1900',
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

  const beatTitle =
    activeBeat === 0
      ? activeHeadline
      : activeBeat === 1
        ? 'Quiet shops to busy storefronts.'
        : 'Orders roll in. Chaya stays hot.';

  return (
    <section
      ref={sectionRef}
      className="relative h-[calc(100svh-58px)] sm:h-[calc(100svh-64px)] min-h-[520px] w-full overflow-hidden bg-[#090b09] text-white"
    >
      {/* Pre-hydration fallback matched per device portrait vs widescreen */}
      <img
        src={`/sequences/clay-hero/mobile/frame_001.webp?v=${SEQUENCE_VERSION}`}
        alt=""
        aria-hidden="true"
        className={`md:hidden pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-200 ${
          ready ? 'opacity-0' : 'opacity-100'
        }`}
      />
      <img
        src={`/sequences/clay-hero/desktop/frame_001.webp?v=${SEQUENCE_VERSION}`}
        alt=""
        aria-hidden="true"
        className={`hidden md:block pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-200 ${
          ready ? 'opacity-0' : 'opacity-100'
        }`}
      />

      {/* Full-Bleed Canvas Video Stage (100% width x 100% height edge-to-edge) */}
      <canvas
        ref={canvasRef}
        aria-label="Kerala clay shop owner transformation video"
        className="absolute inset-0 h-full w-full block"
      />

      {/* Subtle Bottom Edge Scrim only when text is shown (disappears cleanly on logo finale) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black/80 via-black/35 to-transparent transition-opacity duration-500 ${
          activeBeat === 3 ? 'opacity-0' : 'opacity-100'
        }`}
      />

      {/* Minimal Top-Right Language Switcher Only (No Top Banners or Pills) */}
      <div
        className={`absolute top-3 right-3 sm:top-5 sm:right-6 z-20 flex items-center gap-2 transition-opacity duration-300 ${
          activeBeat === 3 ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      >
        {!ready ? <LogoSpinner size="xs" tone="dark" /> : null}
        <div
          className="inline-flex items-center rounded-xl bg-black/50 backdrop-blur-md border border-white/15 p-0.5 text-[10px] sm:text-[11px]"
          role="group"
          aria-label="Language toggle"
        >
          {(['en', 'ml'] as VibeMode[]).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setVibe(mode)}
              className={`rounded-lg px-2 py-0.5 font-semibold transition-colors ${
                vibe === mode
                  ? 'bg-brand-lime text-brand-void font-bold'
                  : 'text-neutral-300 hover:text-white'
              }`}
            >
              {mode === 'en' ? 'EN' : 'മലയാളം'}
            </button>
          ))}
        </div>
      </div>

      {/* Whisper-Light Floating Overlay tucked cleanly near bottom-left corner so 88%+ of the video stays unobstructed */}
      <div
        className={`absolute z-20 bottom-4 left-4 right-16 sm:bottom-8 sm:left-8 sm:right-48 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          activeBeat === 3
            ? 'opacity-0 translate-y-2 pointer-events-none'
            : 'opacity-100 translate-y-0'
        }`}
      >
        <div className="max-w-[260px] sm:max-w-sm lg:max-w-md space-y-2.5 sm:space-y-3">
          {activeBeat === 0 ? (
            <h1 className="text-xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-[1.12] text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
              {beatTitle}
            </h1>
          ) : (
            <h2 className="text-xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-[1.12] text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
              {beatTitle}
            </h2>
          )}

          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="clay-lime clay-press inline-flex items-center gap-1.5 rounded-2xl px-4 py-2 sm:px-5 sm:py-2.5 text-xs sm:text-sm font-extrabold"
            >
              {activeCta}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            {showScrollHint && (
              <span className="inline-flex items-center gap-1 text-[11px] font-mono text-neutral-300/90">
                Scroll <ArrowDown className="h-3 w-3 text-brand-lime" />
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
