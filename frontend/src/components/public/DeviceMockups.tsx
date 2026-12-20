'use client';

import React from 'react';
import { ProjectCategory } from '@/lib/types';
import { ClayTiltSurface } from '@/components/motion/MotionPrimitives';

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
        lightScreen ? 'bg-[#F8FAF4] text-[#111311]' : 'bg-[#141714] text-white'
      }`}
    >
      {/* Clean Top Window Header */}
      <div
        className={`flex items-center justify-between px-3 py-1.5 text-[9px] font-mono border-b shrink-0 ${
          lightScreen
            ? 'bg-white border-neutral-200 text-neutral-500'
            : 'bg-[#1D201D] border-white/10 text-neutral-400'
        }`}
      >
        <div className="flex items-center gap-1">
          <span className="h-1.5 w-1.5 rounded-full bg-neutral-400/50" />
          <span className="h-1.5 w-1.5 rounded-full bg-neutral-400/40" />
          <span className="h-1.5 w-1.5 rounded-full bg-brand-lime/70" />
        </div>
        <div
          className={`px-2.5 py-0.5 rounded-md text-[8px] font-semibold truncate max-w-[130px] sm:max-w-[180px] ${
            lightScreen ? 'bg-[#EEF2E8] text-neutral-600' : 'bg-black/35 text-neutral-300'
          }`}
        >
          {cleanDomain}
        </div>
        <span className="text-[8px] font-bold text-brand-olive dark:text-brand-lime">IN</span>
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
        <span className="rounded-lg bg-brand-lime text-brand-void px-2.5 py-0.5 text-[8px] font-bold">
          {ctaLabel}
        </span>
      </div>

      {/* Split Clay Scene + Concise Copy */}
      <div className="flex-1 grid grid-cols-12 gap-2.5 sm:gap-4 px-3.5 sm:px-5 py-2 items-center min-h-0">
        <div className="col-span-6 space-y-1.5 sm:space-y-2 min-w-0">
          {tag && (
            <div
              className={`text-[7px] sm:text-[8px] font-mono uppercase tracking-wider truncate ${
                lightScreen ? 'text-brand-olive font-bold' : 'text-brand-lime/90'
              }`}
            >
              {tag}
            </div>
          )}
          <div className="text-xs sm:text-base md:text-lg font-extrabold leading-[1.14] line-clamp-3">
            {headline}
          </div>
          <div className="pt-0.5">
            <span className="inline-block rounded-lg bg-brand-lime text-brand-void px-2.5 py-1 text-[8px] sm:text-[9px] font-bold">
              {ctaLabel}
            </span>
          </div>
        </div>

        <div className="col-span-6 h-full max-h-28 sm:max-h-40 rounded-2xl overflow-hidden border border-white/15">
          <img src={image} alt={brandName} className="w-full h-full object-cover" />
        </div>
      </div>

      {/* Clean Bottom Mini Metric Strips */}
      <div className="px-3.5 sm:px-5 pb-2.5 pt-1 grid grid-cols-3 gap-1.5 sm:gap-2 shrink-0">
        {chips.slice(0, 3).map((chip) => (
          <div
            key={chip}
            className={`rounded-lg px-2 py-1 text-[7px] sm:text-[8px] font-semibold truncate text-center ${
              lightScreen
                ? 'bg-white text-neutral-700 border border-neutral-200/80'
                : 'bg-[#1D201C] text-neutral-200 border border-white/10'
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
    <ClayTiltSurface intensity={6} className="w-full max-w-full min-w-0 select-none">
      {/* Matte Clay Laptop Lid */}
      <div
        className="relative w-[90%] mx-auto rounded-t-[20px] sm:rounded-t-[26px] p-[6px] sm:p-[10px]"
        style={{
          backgroundColor: '#1E211D',
          boxShadow:
            '0 18px 34px -18px rgba(0,0,0,0.42), inset 0 1.5px 3px rgba(255,255,255,0.14), inset 0 -3px 6px rgba(0,0,0,0.45)',
        }}
      >
        <div className="absolute top-[6px] sm:top-[10px] left-1/2 -translate-x-1/2 z-20 w-14 sm:w-20 h-2.5 sm:h-3.5 bg-[#141613] rounded-b-xl flex items-center justify-center">
          <span className="h-1 w-1 rounded-full bg-neutral-600" />
        </div>

        <div className="relative aspect-[16/10] w-full rounded-[12px] sm:rounded-[16px] overflow-hidden bg-[#141714] ring-1 ring-black/50">
          <MiniWebsiteScreen {...props} />
        </div>
      </div>

      {/* Matte Clay Base Deck */}
      <div
        className="relative w-full h-3 sm:h-4 rounded-b-[16px] rounded-t-sm flex justify-center"
        style={{
          backgroundColor: '#5B6058',
          boxShadow:
            '0 10px 18px -10px rgba(0,0,0,0.28), inset 0 1.5px 2px rgba(255,255,255,0.32), inset 0 -2px 4px rgba(0,0,0,0.4)',
        }}
      >
        <div className="w-16 sm:w-24 h-1 sm:h-1.5 rounded-b-lg bg-[#242723]" />
      </div>
    </ClayTiltSurface>
  );
}

export function TabletMockup(props: MockupScreenProps) {
  return (
    <ClayTiltSurface intensity={7} className="w-full max-w-[440px] mx-auto min-w-0 select-none">
      <div
        className="relative rounded-[26px] sm:rounded-[32px] p-2.5 sm:p-3.5"
        style={{
          backgroundColor: '#E9EDE3',
          boxShadow:
            '0 16px 30px -16px rgba(17,19,17,0.2), inset 0 2px 4px rgba(255,255,255,0.9), inset 0 -4px 8px rgba(176,188,166,0.45)',
        }}
      >
        <div className="relative aspect-[16/11] w-full rounded-[16px] sm:rounded-[20px] overflow-hidden bg-[#F8FAF4] ring-1 ring-black/10">
          <MiniWebsiteScreen {...props} lightScreen />
        </div>
      </div>
    </ClayTiltSurface>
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
    <ClayTiltSurface intensity={8} className="w-[186px] sm:w-[214px] mx-auto min-w-0 select-none">
      <div
        className="relative rounded-[32px] p-2.5"
        style={{
          backgroundColor: '#1E211D',
          boxShadow:
            '0 18px 34px -16px rgba(0,0,0,0.34), inset 0 2px 4px rgba(255,255,255,0.16), inset 0 -5px 10px rgba(0,0,0,0.5)',
        }}
      >
        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-20 w-12 h-2.5 rounded-full bg-black" />

        <div className="relative aspect-[9/17] w-full rounded-[23px] overflow-hidden bg-[#F8FAF4] text-[#111311] flex flex-col justify-between p-3 pt-7">
          <div className="flex items-center justify-between text-[9px] font-bold gap-1">
            <span className="truncate">{brandName}</span>
            <span className="text-[8px] font-mono text-brand-olive shrink-0">APP</span>
          </div>

          <div className="h-28 sm:h-32 rounded-2xl overflow-hidden border border-neutral-200 my-1.5">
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
              <span className="rounded-lg bg-brand-lime text-brand-void px-2.5 py-1 text-[9px] font-bold shrink-0">
                {ctaLabel}
              </span>
            </div>
          </div>
        </div>
      </div>
    </ClayTiltSurface>
  );
}

export function DesktopDisplayMockup(props: MockupScreenProps) {
  return (
    <ClayTiltSurface intensity={6} className="w-full max-w-[460px] mx-auto min-w-0 select-none">
      <div
        className="rounded-[24px] p-2.5 sm:p-3"
        style={{
          backgroundColor: '#1E211D',
          boxShadow:
            '0 18px 34px -18px rgba(0,0,0,0.36), inset 0 2px 4px rgba(255,255,255,0.16), inset 0 -5px 10px rgba(0,0,0,0.5)',
        }}
      >
        <div className="relative aspect-[16/10] w-full rounded-[15px] overflow-hidden bg-[#141714] ring-1 ring-black/50">
          <MiniWebsiteScreen {...props} />
        </div>
      </div>
      <div className="w-12 sm:w-14 h-4 sm:h-5 mx-auto bg-[#5B6058]" />
      <div className="w-24 sm:w-28 h-2 mx-auto rounded-full bg-[#4E524B]" />
    </ClayTiltSurface>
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
