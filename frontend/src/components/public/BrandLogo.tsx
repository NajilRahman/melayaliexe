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
        className={`h-9 w-9 rounded-2xl flex items-center justify-center transition-transform hover:scale-105 ${
          theme === 'dark'
            ? 'bg-[#20241F] border border-white/10 shadow-[inset_0_1.5px_2px_rgba(255,255,255,0.12),inset_0_-3px_5px_rgba(0,0,0,0.45)]'
            : 'bg-[#171A16] border border-black/10'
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
          <span className={theme === 'dark' ? 'text-brand-lime' : 'text-brand-olive'}>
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
