import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { fetchServerJson } from '@/lib/api';
import { ProcessStepItem, SiteSettingsItem } from '@/lib/types';
import { ProcessTimeline } from '@/components/public/ProcessTimeline';

export const dynamic = 'force-dynamic';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://malayaliexe.in';

export const metadata: Metadata = {
  title: 'Our 6-Step Process | Brief to Launch in 1–3+ Days',
  description:
    'See how Malayali.exe ships websites and custom software across 6 clear steps: WhatsApp Brief, Scope & Estimate, Prototype, Development, Testing, and Launch.',
  alternates: { canonical: `${SITE_URL}/process` },
};

export default async function ProcessPage() {
  const data = await fetchServerJson<{
    settings: SiteSettingsItem | null;
    steps: ProcessStepItem[];
  }>('/public/process');

  const cfg = data?.settings?.processContent;
  const steps = data?.steps || [];

  return (
    <>
      <section className="bg-[#141714] text-white py-14 border-b border-white/10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-neutral-400">
            {cfg?.heroEyebrow || 'EXECUTION PROCESS • 01 TO 06'}
          </div>
          <h1 className="mt-3 text-4xl sm:text-5xl font-extrabold tracking-tight max-w-3xl">
            {cfg?.heroTitle || 'From WhatsApp brief to live build—zero friction.'}
          </h1>
          <p className="mt-3 text-sm sm:text-base text-neutral-300 max-w-2xl leading-relaxed">
            {cfg?.heroDescription ||
              '₹999 static launches in 1–3 days up to custom MERN CRM software across six clear steps.'}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 space-y-12">
        <ProcessTimeline steps={steps} />

        <div className="clay-obsidian rounded-[30px] text-white p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-brand-lime font-semibold">
              {cfg?.ctaEyebrow || 'Step 01 Starts Here'}
            </div>
            <h3 className="mt-1 text-2xl font-extrabold">
              {cfg?.ctaTitle || 'Ready to send your project brief?'}
            </h3>
          </div>
          <Link
            href="/contact"
            className="clay-lime clay-press inline-flex items-center gap-2 rounded-2xl px-7 py-3.5 text-xs font-extrabold shrink-0"
          >
            {cfg?.ctaLabel || 'Start Step 01'} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
