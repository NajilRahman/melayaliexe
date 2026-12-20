'use client';

import React from 'react';
import { ProjectCategory } from '@/lib/types';

export interface MockupScreenProps {
  brandName: string;
  domain?: string;
  navItems?: string[];
  tag?: string;
  headline: string;
  ctaLabel?: string;
  image: string;
  chips?: string[];
  lightScreen?: boolean;
}

function MiniWebsiteScreen({
  brandName,
  domain,
  navItems = ['Home', 'Work', 'Book'],
  tag,
  headline,
  ctaLabel = 'Explore',
  image,
  chips = ['Fast 4G', 'Local SEO', 'WhatsApp'],
  lightScreen = false,
}: MockupScreenProps) {
  const cleanDomain =
    domain || `${brandName.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 16) || 'studio'}.in`;

  return (
    <div
      className={`w-full h-full flex flex-col justify-between overflow-hidden ${
        lightScreen ? 'bg-[#F8FAF4] text-[#111311]' : 'bg-[#121512] text-white'
      }`}
    >
      {/* Tactile Clay Browser Bar */}
      <div
        className={`flex items-center justify-between px-3 py-1.5 text-[9px] font-mono border-b shrink-0 ${
          lightScreen
            ? 'bg-white/90 border-neutral-200/80 text-neutral-500'
            : 'bg-[#1C201C] border-white/10 text-neutral-400'
        }`}
      >
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#FF6B6B] shadow-inner" />
          <span className="h-2 w-2 rounded-full bg-[#FFD166] shadow-inner" />
          <span className="h-2 w-2 rounded-full bg-[#C3F836] shadow-inner" />
        </div>
        <div
          className={`px-2.5 py-0.5 rounded-full text-[8px] font-semibold truncate max-w-[130px] sm:max-w-[180px] ${
            lightScreen
              ? 'bg-[#EEF2E8] text-neutral-600'
              : 'bg-black/45 text-neutral-300 border border-white/5'
          }`}
        >
          {cleanDomain}
        </div>
        <span className="text-[8px] font-bold text-[#090A09] bg-brand-lime px-2 py-0.5 rounded-full">
          LIVE
        </span>
      </div>

      {/* Mini Navbar */}
      <div className="flex items-center justify-between px-3.5 sm:px-5 pt-2.5 pb-1 shrink-0">
        <span className="text-[10px] sm:text-xs font-extrabold tracking-tight truncate">
          {brandName}
        </span>
        <div className="hidden sm:flex items-center gap-3 text-[9px] opacity-75">
          {navItems.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
        <span className="rounded-full bg-brand-lime text-brand-void px-2.5 py-0.5 text-[8px] font-bold shadow-sm">
          {ctaLabel}
        </span>
      </div>

      {/* Split Clay Scene + Concise Copy */}
      <div className="flex-1 grid grid-cols-12 gap-2.5 sm:gap-4 px-3.5 sm:px-5 py-2 items-center min-h-0">
        <div className="col-span-6 space-y-1.5 sm:space-y-2 min-w-0">
          {tag && (
            <div
              className={`inline-block rounded-full px-2 py-0.5 text-[7px] sm:text-[8px] font-mono uppercase tracking-wider truncate max-w-full ${
                lightScreen
                  ? 'bg-[#E9F7C2] text-brand-olive font-bold'
                  : 'bg-white/10 text-brand-lime'
              }`}
            >
              {tag}
            </div>
          )}
          <div className="text-xs sm:text-base md:text-lg font-extrabold leading-[1.14] line-clamp-3">
            {headline}
          </div>
          <div className="pt-0.5 flex items-center gap-1.5">
            <span className="inline-block rounded-full bg-brand-lime text-brand-void px-3 py-1 text-[8px] sm:text-[9px] font-bold shadow-[0_4px_10px_rgba(195,248,54,0.35)]">
              {ctaLabel}
            </span>
          </div>
        </div>

        <div className="col-span-6 h-full max-h-28 sm:max-h-40 rounded-2xl overflow-hidden border-2 border-white/15 shadow-[0_10px_22px_rgba(0,0,0,0.28)]">
          <img src={image} alt={brandName} className="w-full h-full object-cover" />
        </div>
      </div>

      {/* Bottom Mini Clay Pills */}
      <div className="px-3.5 sm:px-5 pb-2.5 pt-1 grid grid-cols-3 gap-1.5 sm:gap-2 shrink-0">
        {chips.slice(0, 3).map((chip) => (
          <div
            key={chip}
            className={`rounded-xl px-2 py-1 text-[7px] sm:text-[8px] font-semibold truncate text-center ${
              lightScreen
                ? 'bg-white text-neutral-700 shadow-[0_4px_10px_rgba(0,0,0,0.06),inset_0_-2px_4px_rgba(200,210,190,0.35)]'
                : 'bg-[#1D211C] text-neutral-200 border border-white/10 shadow-[inset_0_1px_2px_rgba(255,255,255,0.1)]'
            }`}
          >
            {chip}
          </div>
        ))}
      </div>
    </div>
  );
}

export function HighCraftLaptop(props: MockupScreenProps) {
  return (
    <div className="w-full max-w-full min-w-0 select-none">
      {/* Sculpted Matte-Clay Laptop Lid */}
      <div
        className="relative w-[90%] mx-auto rounded-t-[22px] sm:rounded-t-[28px] p-[7px] sm:p-[11px]"
        style={{
          background: 'linear-gradient(160deg, #323631 0%, #1B1D1A 60%, #121412 100%)',
          boxShadow:
            '0 24px 48px -14px rgba(0,0,0,0.48), inset 0 2px 5px rgba(255,255,255,0.22), inset 0 -4px 10px rgba(0,0,0,0.6)',
        }}
      >
        {/* Puffy Camera Pill */}
        <div className="absolute top-[7px] sm:top-[11px] left-1/2 -translate-x-1/2 z-20 w-14 sm:w-20 h-3 sm:h-4 bg-[#121412] rounded-b-xl flex items-center justify-center shadow-inner">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-lime/70" />
        </div>

        {/* Soft Sculpted 16:10 Screen */}
        <div className="relative aspect-[16/10] w-full rounded-[14px] sm:rounded-[18px] overflow-hidden bg-[#121512] ring-2 ring-black/60 shadow-inner">
          <MiniWebsiteScreen {...props} />
        </div>
      </div>

      {/* Sculpted Rounded Clay Deck Base */}
      <div
        className="relative w-full h-3.5 sm:h-4.5 rounded-b-[18px] rounded-t-sm flex justify-center"
        style={{
          background: 'linear-gradient(180deg, #8F948B 0%, #4E524B 48%, #222421 100%)',
          boxShadow:
            '0 14px 24px -8px rgba(0,0,0,0.35), inset 0 2px 3px rgba(255,255,255,0.45), inset 0 -3px 6px rgba(0,0,0,0.55)',
        }}
      >
        <div className="w-16 sm:w-24 h-1.5 sm:h-2 rounded-b-xl bg-[#181A17]/90" />
      </div>
    </div>
  );
}

export function TabletMockup(props: MockupScreenProps) {
  return (
    <div className="w-full max-w-[440px] mx-auto min-w-0 select-none">
      {/* Puffy Warm Ivory/Olive Clay Tablet */}
      <div
        className="relative rounded-[28px] sm:rounded-[34px] p-2.5 sm:p-3.5"
        style={{
          background: 'linear-gradient(160deg, #FFFFFF 0%, #E7ECE0 100%)',
          boxShadow:
            '0 22px 42px -14px rgba(17,19,17,0.22), inset 0 3px 6px rgba(255,255,255,1), inset 0 -6px 12px rgba(178,192,166,0.55)',
        }}
      >
        <div className="relative aspect-[16/11] w-full rounded-[18px] sm:rounded-[22px] overflow-hidden bg-[#F8FAF4] ring-1 ring-black/10 shadow-inner">
          <MiniWebsiteScreen {...props} lightScreen />
        </div>
      </div>
    </div>
  );
}

export function PhoneMockup({
  brandName,
  tag,
  headline,
  ctaLabel = 'Explore',
  image,
  chips = ['Fast 4G', 'Mobile Ready'],
}: MockupScreenProps) {
  return (
    <div className="w-[186px] sm:w-[214px] mx-auto min-w-0 select-none">
      {/* Sculpted Gloss-Matte Clay Phone */}
      <div
        className="relative rounded-[34px] p-2.5"
        style={{
          background: 'linear-gradient(160deg, #353934 0%, #191B18 100%)',
          boxShadow:
            '0 24px 44px -14px rgba(0,0,0,0.42), inset 0 3px 6px rgba(255,255,255,0.24), inset 0 -6px 12px rgba(0,0,0,0.65)',
        }}
      >
        {/* Sculpted Top Pill */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-20 w-12 h-2.5 rounded-full bg-black shadow-inner" />

        <div className="relative aspect-[9/17] w-full rounded-[24px] overflow-hidden bg-[#F8FAF4] text-[#111311] flex flex-col justify-between p-3 pt-7 shadow-inner">
          <div className="flex items-center justify-between text-[9px] font-bold gap-1">
            <span className="truncate">{brandName}</span>
            <span className="text-[8px] font-mono bg-[#E9F7C2] text-brand-olive px-1.5 py-0.5 rounded-full shrink-0">
              APP
            </span>
          </div>

          <div className="h-28 sm:h-32 rounded-2xl overflow-hidden border-2 border-white shadow-[0_10px_20px_rgba(0,0,0,0.12)] my-1.5">
            <img src={image} alt={brandName} className="w-full h-full object-cover" />
          </div>

          <div className="space-y-1.5">
            {tag && (
              <div className="text-[8px] font-mono uppercase text-brand-olive font-bold truncate">
                {tag}
              </div>
            )}
            <div className="text-xs font-extrabold leading-snug line-clamp-2">{headline}</div>
            <div className="pt-1 flex items-center justify-between gap-1">
              <span className="text-[9px] font-mono font-semibold text-neutral-500 truncate">
                {chips[0] || 'Fast 4G'}
              </span>
              <span className="rounded-full bg-brand-lime text-brand-void px-3 py-1 text-[9px] font-bold shadow-[0_4px_10px_rgba(163,230,53,0.4)] shrink-0">
                {ctaLabel}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function DesktopDisplayMockup(props: MockupScreenProps) {
  return (
    <div className="w-full max-w-[460px] mx-auto min-w-0 select-none">
      {/* Puffy Studio Clay Monitor */}
      <div
        className="rounded-[26px] p-2.5 sm:p-3"
        style={{
          background: 'linear-gradient(160deg, #323631 0%, #161816 100%)',
          boxShadow:
            '0 24px 48px -14px rgba(0,0,0,0.42), inset 0 2px 5px rgba(255,255,255,0.22), inset 0 -6px 12px rgba(0,0,0,0.65)',
        }}
      >
        <div className="relative aspect-[16/10] w-full rounded-[16px] overflow-hidden bg-[#121512] ring-2 ring-black/50">
          <MiniWebsiteScreen {...props} />
        </div>
      </div>
      {/* Sculpted Clay Stand */}
      <div
        className="w-12 sm:w-14 h-4 sm:h-5 mx-auto"
        style={{
          background: 'linear-gradient(180deg, #6E736B 0%, #3E423C 100%)',
          boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.35)',
        }}
      />
      <div
        className="w-24 sm:w-28 h-2.5 mx-auto rounded-full"
        style={{
          background: 'linear-gradient(180deg, #A3A89F 0%, #5B5F58 100%)',
          boxShadow:
            '0 10px 18px -6px rgba(0,0,0,0.35), inset 0 1.5px 3px rgba(255,255,255,0.5)',
        }}
      />
    </div>
  );
}

export function ProjectHardwareStage({
  category,
  props,
}: {
  category: ProjectCategory;
  props: MockupScreenProps;
}) {
  if (category === 'UI/UX') {
    return <TabletMockup {...props} />;
  }
  if (category === 'E-commerce') {
    return <PhoneMockup {...props} />;
  }
  if (category === 'Software') {
    return <DesktopDisplayMockup {...props} />;
  }
  return <HighCraftLaptop {...props} />;
}
