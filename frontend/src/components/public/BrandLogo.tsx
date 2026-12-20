import React from 'react';

export function BrandLogo({
  theme = 'dark',
  showSubtitle = false,
}: {
  theme?: 'dark' | 'light';
  showSubtitle?: boolean;
}) {
  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div
        className={`h-10 w-10 rounded-full flex items-center justify-center transition-transform hover:scale-105 ${
          theme === 'dark'
            ? 'bg-gradient-to-br from-[#282C26] to-[#111311] border border-brand-lime/60 shadow-[0_8px_16px_-4px_rgba(0,0,0,0.45),inset_0_2px_4px_rgba(255,255,255,0.28),inset_0_-3px_6px_rgba(0,0,0,0.65)]'
            : 'bg-gradient-to-br from-[#282C26] to-[#111311] border border-brand-olive/40 shadow-[0_8px_16px_-4px_rgba(17,19,17,0.22),inset_0_2px_4px_rgba(255,255,255,0.25)]'
        }`}
      >
        <span className="font-mono text-[11px] font-bold tracking-tight text-white">
          m<span className="text-brand-lime">.exe</span>
        </span>
      </div>
      <div className="flex flex-col leading-none">
        <div className="flex items-baseline gap-0.5 text-lg font-extrabold tracking-tight">
          <span className={theme === 'dark' ? 'text-white' : 'text-brand-ink'}>
            Malayali
          </span>
          <span className={theme === 'dark' ? 'brand-gradient-text' : 'text-brand-olive'}>
            .exe
          </span>
        </div>
        {showSubtitle && (
          <span
            className={`text-[10px] font-mono tracking-[0.14em] uppercase mt-0.5 ${
              theme === 'dark' ? 'text-neutral-400' : 'text-brand-slate'
            }`}
          >
            Kerala Digital Studio
          </span>
        )}
      </div>
    </div>
  );
}
