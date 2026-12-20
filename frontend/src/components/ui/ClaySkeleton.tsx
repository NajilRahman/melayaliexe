import React from 'react';
import { LogoSpinner } from './LogoSpinner';

export function Bone({
  className = '',
  dark = false,
}: {
  className?: string;
  dark?: boolean;
}) {
  return <div className={`${dark ? 'clay-skeleton-dark' : 'clay-skeleton'} ${className}`} />;
}

export function HomePageSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading Malayali.exe" className="bg-brand-canvas">
      {/* Hero Obsidian Skeleton */}
      <section className="relative overflow-hidden bg-[#141714] pt-8 pb-16 sm:pt-12 sm:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10">
            <div className="flex items-center gap-3">
              <LogoSpinner size="sm" tone="dark" />
              <Bone dark className="h-3.5 w-48 rounded-full" />
            </div>
            <Bone dark className="h-9 w-56 rounded-full" />
          </div>

          <div className="mt-10 grid gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <Bone dark className="h-12 w-full rounded-2xl" />
              <Bone dark className="h-12 w-4/5 rounded-2xl" />
              <Bone dark className="h-5 w-11/12 rounded-full" />
              <Bone dark className="h-5 w-2/3 rounded-full" />
              <div className="pt-2 flex gap-3">
                <Bone dark className="h-12 w-40 rounded-2xl" />
                <Bone dark className="h-12 w-36 rounded-2xl" />
              </div>
              <div className="pt-4 grid grid-cols-2 gap-3 max-w-md">
                <Bone dark className="h-16 rounded-2xl" />
                <Bone dark className="h-16 rounded-2xl" />
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="clay-obsidian rounded-[32px] p-5 sm:p-6 space-y-4">
                <div className="flex gap-2">
                  <Bone dark className="h-8 w-28 rounded-full" />
                  <Bone dark className="h-8 w-28 rounded-full" />
                  <Bone dark className="h-8 w-32 rounded-full" />
                </div>
                <Bone dark className="aspect-[16/10] w-full rounded-[24px]" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Bento Skeleton */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-3">
            <Bone className="h-3 w-36 rounded-full" />
            <Bone className="h-9 w-80 rounded-2xl" />
          </div>
          <Bone className="h-4 w-52 rounded-full" />
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {[0, 1, 2, 3].map((idx) => (
            <div key={idx} className="clay-card rounded-[30px] p-6 space-y-4">
              <div className="flex justify-between">
                <Bone className="h-5 w-24 rounded-full" />
                <Bone className="h-5 w-16 rounded-full" />
              </div>
              <Bone className="h-9 w-28 rounded-2xl" />
              <Bone className="h-4 w-full rounded-full" />
              <Bone className="h-4 w-4/5 rounded-full" />
              <div className="space-y-2 pt-2">
                <Bone className="h-3.5 w-full rounded-full" />
                <Bone className="h-3.5 w-11/12 rounded-full" />
                <Bone className="h-3.5 w-4/5 rounded-full" />
              </div>
              <Bone className="h-11 w-full rounded-2xl mt-2" />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export function PortfolioPageSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading portfolio" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-3 max-w-xl w-full">
          <Bone className="h-3.5 w-32 rounded-full" />
          <Bone className="h-11 w-full max-w-md rounded-2xl" />
          <Bone className="h-4 w-3/4 rounded-full" />
        </div>
        <LogoSpinner size="md" tone="light" label="Loading work showcase..." />
      </div>

      <div className="flex flex-wrap gap-2">
        {[1, 2, 3, 4, 5].map((n) => (
          <Bone key={n} className="h-9 w-24 rounded-full" />
        ))}
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        {[0, 1, 2, 3].map((idx) => (
          <div key={idx} className="clay-card rounded-[32px] p-6 space-y-5">
            <Bone className="aspect-[16/10] w-full rounded-[24px]" />
            <div className="flex justify-between gap-3">
              <Bone className="h-6 w-48 rounded-xl" />
              <Bone className="h-6 w-20 rounded-full" />
            </div>
            <Bone className="h-4 w-full rounded-full" />
            <Bone className="h-4 w-5/6 rounded-full" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function ServicesPageSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading services" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-3 max-w-xl w-full">
          <Bone className="h-3.5 w-28 rounded-full" />
          <Bone className="h-11 w-80 rounded-2xl" />
          <Bone className="h-4 w-full max-w-lg rounded-full" />
        </div>
        <LogoSpinner size="md" tone="light" label="Loading services..." />
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2, 3, 4, 5].map((idx) => (
          <div key={idx} className="clay-card rounded-[30px] p-6 space-y-4">
            <div className="flex justify-between">
              <Bone className="h-10 w-10 rounded-2xl" />
              <Bone className="h-6 w-20 rounded-full" />
            </div>
            <Bone className="h-6 w-44 rounded-xl" />
            <Bone className="h-4 w-full rounded-full" />
            <Bone className="h-4 w-4/5 rounded-full" />
            <Bone className="h-10 w-full rounded-2xl mt-2" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function DetailPageSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading details" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 space-y-10">
      <div className="flex items-center justify-between gap-4">
        <Bone className="h-5 w-32 rounded-full" />
        <LogoSpinner size="sm" tone="light" label="Loading case study..." />
      </div>
      <div className="clay-obsidian rounded-[32px] p-7 sm:p-10 space-y-6">
        <Bone dark className="h-4 w-36 rounded-full" />
        <Bone dark className="h-12 w-3/4 rounded-2xl" />
        <Bone dark className="h-5 w-2/3 rounded-full" />
        <Bone dark className="aspect-[16/9] w-full rounded-[24px]" />
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <div className="clay-card rounded-[28px] p-6 space-y-3">
          <Bone className="h-6 w-40 rounded-xl" />
          <Bone className="h-4 w-full rounded-full" />
          <Bone className="h-4 w-5/6 rounded-full" />
        </div>
        <div className="clay-card rounded-[28px] p-6 space-y-3">
          <Bone className="h-6 w-40 rounded-xl" />
          <Bone className="h-4 w-full rounded-full" />
          <Bone className="h-4 w-4/5 rounded-full" />
        </div>
      </div>
    </div>
  );
}

export function GuidesPageSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading guides" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-3">
          <Bone className="h-3.5 w-32 rounded-full" />
          <Bone className="h-10 w-80 rounded-2xl" />
        </div>
        <LogoSpinner size="md" tone="light" label="Loading knowledge hub..." />
      </div>
      <Bone className="h-12 w-full max-w-md rounded-2xl" />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2, 3, 4, 5].map((idx) => (
          <div key={idx} className="clay-card rounded-[28px] p-6 space-y-3">
            <Bone className="h-4 w-24 rounded-full" />
            <Bone className="h-6 w-full rounded-xl" />
            <Bone className="h-4 w-11/12 rounded-full" />
            <Bone className="h-4 w-3/4 rounded-full" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function AdminDashboardSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading overview metrics" className="space-y-8">
      <div className="flex items-center justify-between">
        <LogoSpinner size="sm" tone="light" label="Fetching studio KPIs..." />
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {[0, 1, 2, 3].map((idx) => (
          <div key={idx} className="clay-card rounded-[28px] p-5 space-y-3">
            <Bone className="h-3.5 w-24 rounded-full" />
            <Bone className="h-8 w-20 rounded-xl" />
            <Bone className="h-3 w-36 rounded-full" />
          </div>
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="clay-card rounded-[28px] p-6 space-y-4">
          <Bone className="h-5 w-44 rounded-xl" />
          <Bone className="h-40 w-full rounded-2xl" />
        </div>
        <div className="clay-card rounded-[28px] p-6 space-y-4">
          <Bone className="h-5 w-44 rounded-xl" />
          <Bone className="h-40 w-full rounded-2xl" />
        </div>
      </div>
    </div>
  );
}

export function AdminTableSkeleton({ label = 'Loading records...' }: { label?: string }) {
  return (
    <div aria-busy="true" aria-label={label} className="space-y-4 py-2">
      <div className="flex items-center">
        <LogoSpinner size="sm" tone="light" label={label} />
      </div>
      <div className="clay-card-sm rounded-[24px] p-5 space-y-3">
        <Bone className="h-8 w-full rounded-xl" />
        {[0, 1, 2, 3, 4].map((row) => (
          <Bone key={row} className="h-12 w-full rounded-xl" />
        ))}
      </div>
    </div>
  );
}

export function AdminCardsSkeleton({ label = 'Loading workspace...' }: { label?: string }) {
  return (
    <div aria-busy="true" aria-label={label} className="space-y-6 py-2">
      <LogoSpinner size="sm" tone="light" label={label} />
      <div className="grid gap-6 md:grid-cols-2">
        {[0, 1, 2, 3].map((idx) => (
          <div key={idx} className="clay-card rounded-[28px] p-6 space-y-3">
            <Bone className="h-5 w-40 rounded-xl" />
            <Bone className="h-10 w-full rounded-xl" />
            <Bone className="h-10 w-4/5 rounded-xl" />
          </div>
        ))}
      </div>
    </div>
  );
}
