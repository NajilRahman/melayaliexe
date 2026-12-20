import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, MapPin } from 'lucide-react';
import { fetchServerJson } from '@/lib/api';
import { SiteSettingsItem } from '@/lib/types';

export const dynamic = 'force-dynamic';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://malayaliexe.in';

export const metadata: Metadata = {
  title: 'Studio | About Malayali.exe — Independent Kerala Web & Software Studio',
  description:
    'Meet Malayali.exe (@malayali.exe) — an independent Kerala web engineering and custom software studio focused on fast Next.js sites, MERN applications, and local SEO.',
  alternates: { canonical: `${SITE_URL}/studio` },
};

const FALLBACK_PRINCIPLES = [
  {
    code: '01',
    title: 'Direct Builder Collaboration',
    desc: 'When you message Malayali.exe, you speak directly with the person designing your layout, writing your Next.js/MERN code, and configuring your SEO—never bounced across account managers.',
  },
  {
    code: '02',
    title: 'Performance Before Decoration',
    desc: 'Kerala users browse predominantly on mobile 4G/5G links. We prioritize sub-1.5s first load, clean HTML semantics, and accessible typography over bloated visual clutter.',
  },
  {
    code: '03',
    title: 'Honest Freelance Economics',
    desc: 'Static starter websites begin at ₹999 and custom software at ₹9,999, with domain and hosting kept transparently in your own name at actual registrar cost.',
  },
  {
    code: '04',
    title: 'Engineered for Search & AI Discovery',
    desc: 'Every business site is structured cleanly for Google search, Google Maps across Kerala districts, and modern AI discovery.',
  },
];

const FALLBACK_STACK = [
  'Next.js (App Router)',
  'React & TypeScript',
  'Node.js & Express MVC',
  'MongoDB & Mongoose',
  'Tailwind CSS',
  'Framer Motion & GSAP',
  'Meta Graph & CAPI',
  'Razorpay UPI Integration',
];

export default async function StudioPage() {
  const data = await fetchServerJson<{ settings: SiteSettingsItem | null }>('/public/studio');
  const settings = data?.settings;
  const sc = settings?.studioContent;

  const principles =
    sc?.principles && sc.principles.length > 0 ? sc.principles : FALLBACK_PRINCIPLES;
  const stack = sc?.techStack && sc.techStack.length > 0 ? sc.techStack : FALLBACK_STACK;
  const paragraphs =
    sc?.storyParagraphs && sc.storyParagraphs.length > 0
      ? sc.storyParagraphs
      : [
          'Across Kerala—from Fort Kochi cafes and Thrissur clinics to Kozhikode D2C spice makers and Gulf-managed ventures—countless strong businesses still depend solely on Instagram profiles or slow ₹15,000+ template websites that fail to convert Google searches.',
          'We speak both the business reality of Kerala (WhatsApp-first customer flows, UPI checkout habits, Malayalam & English audiences) and modern software engineering (Next.js SSR, Express MVC APIs, MongoDB, and Meta Lead Ads webhooks).',
        ];

  return (
    <>
      <section className="bg-[#141714] text-white py-16 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-neutral-400">
              {sc?.heroEyebrow || 'STUDIO • INDEPENDENT DIGITAL ENGINEERING'}
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
              {sc?.heroTitle ||
                'Malayali.exe — Websites & Software built for businesses that refuse to blend in.'}
            </h1>
            <p className="text-base text-neutral-300 leading-relaxed max-w-2xl">
              {sc?.heroDescription ||
                'Independent Kerala web & software studio under @malayali.exe—bringing tactile craft, Next.js speed, and real software within reach.'}
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="clay-obsidian rounded-[32px] p-3">
              <img
                src={sc?.heroImage || '/images/studio-desk.jpg'}
                alt="Malayali.exe Studio in Kerala"
                className="w-full h-72 rounded-[24px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 space-y-16">
        <div className="grid gap-10 lg:grid-cols-12 items-start">
          <div className="lg:col-span-5">
            <div className="text-xs font-mono uppercase tracking-wider text-brand-olive font-bold">
              {sc?.storyEyebrow || 'WHY KERALA BUSINESSES'}
            </div>
            <h2 className="mt-2 text-3xl font-extrabold text-brand-ink">
              {sc?.storyTitle || 'Local nuance meets modern web engineering.'}
            </h2>
          </div>
          <div className="lg:col-span-7 space-y-4 text-sm sm:text-base text-brand-slate leading-relaxed">
            {paragraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-brand-olive font-bold">
            WORKING PRINCIPLES
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {principles.map((p, idx) => (
              <div key={`${p.code}-${idx}`} className="clay-card clay-press rounded-[28px] p-6 space-y-2.5">
                <div className="text-xs font-mono font-bold text-brand-olive">{p.code}</div>
                <h3 className="text-xl font-extrabold text-brand-ink">{p.title}</h3>
                <p className="text-sm text-brand-slate leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 clay-card rounded-[28px] p-6 sm:p-8 space-y-5">
            <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-brand-olive font-bold">
              CORE TECHNOLOGY STACK
            </div>
            <h3 className="text-2xl font-extrabold text-brand-ink">
              Production tools we build on daily
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {stack.map((item) => (
                <div
                  key={item}
                  className="clay-card-sm flex items-center gap-2 rounded-2xl px-4 py-2.5 text-xs font-mono font-semibold text-brand-ink"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-brand-olive shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 clay-obsidian rounded-[30px] text-white p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.16em] text-brand-lime font-semibold">
                <MapPin className="h-3.5 w-3.5" /> Location &amp; Availability
              </div>
              <h3 className="text-2xl font-extrabold">
                {sc?.availabilityTitle ||
                  'Based in Kerala. Collaborating across all 14 districts & GCC.'}
              </h3>
              <p className="text-xs text-neutral-300 leading-relaxed">
                {settings?.slotsAvailableText || 'Express 1–3 day slots open weekly.'}{' '}
                {sc?.availabilityBody ||
                  'Smooth remote collaboration via WhatsApp, Google Meet, and live staging links in IST & GST time zones.'}
              </p>
            </div>
            <div className="space-y-3">
              <Link
                href="/contact"
                className="clay-lime clay-press w-full inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-xs font-extrabold"
              >
                Start a Conversation <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/process"
                className="block text-center text-xs font-mono text-neutral-300 hover:text-brand-lime"
              >
                View our 6-step delivery process →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
