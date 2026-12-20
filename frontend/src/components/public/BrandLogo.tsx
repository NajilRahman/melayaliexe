import React from 'react';

export function BrandLogo({
  theme = 'dark',
  showSubtitle = false,
  size = 'md',
}: {
  theme?: 'dark' | 'light';
  showSubtitle?: boolean;
  size?: 'sm' | 'md' | 'lg';
}) {
  const dim =
    size === 'sm' ? 'h-8 w-8' : size === 'lg' ? 'h-11 w-11' : 'h-9 w-9 sm:h-10 sm:w-10';

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div
        className={`${dim} shrink-0 rounded-full overflow-hidden bg-[#090A09] p-[1px] transition-transform duration-300 hover:scale-105 ${
          theme === 'dark'
            ? 'shadow-[0_4px_12px_rgba(0,0,0,0.45)] ring-1 ring-white/15'
            : 'shadow-[0_4px_12px_rgba(18,22,18,0.18)] ring-1 ring-black/10'
        }`}
      >
        <img
          src="/icon-192.png"
          alt="മലയാളി.exe"
          width={44}
          height={44}
          className="h-full w-full rounded-full object-cover scale-[1.03]"
        />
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
