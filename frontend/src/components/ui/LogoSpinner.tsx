import React from 'react';

type SpinnerSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

const SIZE_CLASSES: Record<SpinnerSize, { box: string; inset: string; stroke: number; px: number }> = {
  xs: { box: 'h-5 w-5', inset: 'inset-[2px]', stroke: 5, px: 20 },
  sm: { box: 'h-7 w-7', inset: 'inset-[3px]', stroke: 4.5, px: 28 },
  md: { box: 'h-10 w-10', inset: 'inset-[4px]', stroke: 4, px: 40 },
  lg: { box: 'h-14 w-14', inset: 'inset-[5px]', stroke: 3.5, px: 56 },
  xl: { box: 'h-24 w-24 sm:h-28 sm:w-28', inset: 'inset-[7px]', stroke: 3, px: 112 },
};

export function LogoSpinner({
  size = 'md',
  tone = 'dark',
  label,
  className = '',
}: {
  size?: SpinnerSize;
  tone?: 'dark' | 'light';
  label?: string;
  className?: string;
}) {
  const cfg = SIZE_CLASSES[size];

  return (
    <span
      role="status"
      aria-live="polite"
      aria-label={label || 'Loading'}
      className={`inline-flex items-center gap-2.5 ${className}`}
    >
      <span className={`relative inline-flex shrink-0 items-center justify-center rounded-full ${cfg.box}`}>
        <svg
          viewBox="0 0 64 64"
          aria-hidden="true"
          className="absolute inset-0 h-full w-full logo-orbit-spin"
        >
          <circle
            cx="32"
            cy="32"
            r="29"
            fill="none"
            stroke={tone === 'dark' ? 'rgba(255,255,255,0.14)' : 'rgba(18,22,18,0.10)'}
            strokeWidth={cfg.stroke}
          />
          <circle
            cx="32"
            cy="32"
            r="29"
            fill="none"
            stroke={tone === 'dark' ? '#C3F836' : '#486606'}
            strokeWidth={cfg.stroke}
            strokeLinecap="round"
            strokeDasharray="66 120"
          />
          <circle
            cx="32"
            cy="32"
            r="29"
            fill="none"
            stroke={tone === 'dark' ? 'rgba(195,248,54,0.32)' : 'rgba(195,248,54,0.75)'}
            strokeWidth={cfg.stroke}
            strokeLinecap="round"
            strokeDasharray="18 168"
            strokeDashoffset="-88"
          />
        </svg>

        <span
          className={`absolute ${cfg.inset} overflow-hidden rounded-full bg-[#090A09] shadow-[0_2px_8px_rgba(0,0,0,0.35)]`}
        >
          <img
            src="/icon-192.png"
            alt=""
            width={cfg.px}
            height={cfg.px}
            className="h-full w-full rounded-full object-cover scale-[1.03]"
          />
        </span>
      </span>

      {label ? (
        <span
          className={`text-xs sm:text-sm font-semibold tracking-tight ${
            tone === 'dark' ? 'text-neutral-200' : 'text-brand-slate'
          }`}
        >
          {label}
        </span>
      ) : (
        <span className="sr-only">Loading</span>
      )}
    </span>
  );
}

export function LogoLoadingCard({
  label = 'Loading content...',
  tone = 'light',
}: {
  label?: string;
  tone?: 'dark' | 'light';
}) {
  return (
    <div
      className={`rounded-[28px] p-8 flex flex-col items-center justify-center gap-3 text-center ${
        tone === 'dark' ? 'clay-obsidian text-white' : 'clay-card text-brand-ink'
      }`}
    >
      <LogoSpinner size="lg" tone={tone} />
      <p className={`text-xs font-mono ${tone === 'dark' ? 'text-neutral-300' : 'text-brand-slate'}`}>
        {label}
      </p>
    </div>
  );
}
