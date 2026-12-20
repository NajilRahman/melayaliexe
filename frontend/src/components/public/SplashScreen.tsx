'use client';

import React, { useEffect, useState } from 'react';
import { LogoSpinner } from '@/components/ui/LogoSpinner';

const SPLASH_SESSION_KEY = 'mexe_splash_v1';

export function SplashScreen() {
  const [exiting, setExiting] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const forcePreview =
      typeof window !== 'undefined' &&
      new URLSearchParams(window.location.search).get('splash') === '1';

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let alreadySeen = false;
    try {
      alreadySeen = sessionStorage.getItem(SPLASH_SESSION_KEY) === '1';
    } catch {
      alreadySeen = false;
    }

    if ((alreadySeen && !forcePreview) || reducedMotion) {
      document.documentElement.dataset.splash = 'done';
      setDismissed(true);
      return;
    }

    if (forcePreview) {
      delete document.documentElement.dataset.splash;
    }

    const frameOne = requestAnimationFrame(() => setProgress(35));
    const fillTimer = setTimeout(() => setProgress(100), 180);
    const exitTimer = setTimeout(() => setExiting(true), 1080);
    const doneTimer = setTimeout(() => {
      try {
        sessionStorage.setItem(SPLASH_SESSION_KEY, '1');
      } catch {
        // ignore storage errors
      }
      document.documentElement.dataset.splash = 'done';
      setDismissed(true);
    }, 1520);

    return () => {
      cancelAnimationFrame(frameOne);
      clearTimeout(fillTimer);
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  function skipSplash() {
    setExiting(true);
    try {
      sessionStorage.setItem(SPLASH_SESSION_KEY, '1');
    } catch {
      // ignore
    }
    setTimeout(() => {
      document.documentElement.dataset.splash = 'done';
      setDismissed(true);
    }, 260);
  }

  if (dismissed) return null;

  return (
    <div
      role="dialog"
      aria-label="Welcome to Malayali.exe"
      onClick={skipSplash}
      className={`splash-curtain fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#141714] px-6 text-white select-none transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        exiting ? 'opacity-0 -translate-y-4 pointer-events-none' : 'opacity-100 translate-y-0'
      }`}
    >
      {/* Tactile Matte Clay Center Medallion */}
      <div className="clay-obsidian rounded-[40px] px-9 py-10 sm:px-12 sm:py-12 flex flex-col items-center text-center max-w-sm w-full border border-white/10">
        <LogoSpinner size="xl" tone="dark" />

        <div className="mt-6 space-y-1.5">
          <div className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            <span>Malayali</span>
            <span className="text-brand-lime">.exe</span>
          </div>
          <p className="font-malayalam text-sm text-neutral-300 font-medium">
            മലയാളി.exe — കേരള ഡിജിറ്റൽ സ്റ്റുഡിയോ
          </p>
          <p className="pt-1 font-mono text-[10px] tracking-[0.22em] uppercase text-neutral-400">
            Websites • Software • Digital Solutions
          </p>
        </div>

        {/* Rounded Lime Clay Progress Bar */}
        <div className="mt-7 w-full max-w-[200px] space-y-2">
          <div className="h-2 w-full overflow-hidden rounded-full bg-black/50 p-[2px] shadow-[inset_0_1px_3px_rgba(0,0,0,0.8)]">
            <div
              className="h-full rounded-full bg-brand-lime transition-all duration-700 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-[10px] font-mono text-neutral-500">
            <span>KERALA STUDIO</span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                skipSplash();
              }}
              className="hover:text-brand-lime transition-colors"
            >
              Skip →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
