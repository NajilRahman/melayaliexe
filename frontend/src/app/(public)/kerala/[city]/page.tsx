import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, MapPin, ArrowRight } from 'lucide-react';
import { fetchServerJson } from '@/lib/api';
import { LocationItem, ProjectItem, ServiceItem, SiteSettingsItem } from '@/lib/types';
import { buildLocationGraph } from '@/lib/seo-schema';
import { JsonLd } from '@/components/seo/JsonLd';
import { SimpleMarkdown } from '@/components/public/SimpleMarkdown';
import { LeadCaptureForm } from '@/components/public/LeadCaptureForm';

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ city: string }>;
}): Promise<Metadata> {
  const { city } = await params;
  const data = await fetchServerJson<{ location: LocationItem }>(`/public/locations/${city}`, 60);
  if (!data?.location) return { title: 'Kerala Location Not Found' };
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://malayaliexe.in';
  return {
    title: data.location.metaTitle,
    description: data.location.metaDescription,
    keywords: data.location.keywords,
    alternates: { canonical: `${siteUrl}/kerala/${data.location.slug}` },
  };
}

export default async function KeralaCityPage({
  params,
}: {
  params: Promise<{ city: string }>;
}) {
  const { city } = await params;
  const data = await fetchServerJson<{
    location: LocationItem;
    services: ServiceItem[];
    projects: ProjectItem[];
    allLocations: LocationItem[];
    settings: SiteSettingsItem | null;
  }>(`/public/locations/${city}`, 60);

  if (!data?.location) notFound();
  const { location, services, allLocations, settings } = data;
  const schema = buildLocationGraph(location, settings);

  return (
    <>
      <JsonLd data={schema} />

      <section className="bg-[#121512] text-white py-14 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-8 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7">
            <Link
              href="/#kerala-coverage"
              className="clay-pill-dark clay-press inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-mono text-neutral-300 hover:text-brand-lime"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> All 14 Kerala Districts
            </Link>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <span className="clay-lime inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-mono font-extrabold">
                <MapPin className="h-3.5 w-3.5" />
                {location.city}, {location.district}
              </span>
              <span className="font-malayalam text-sm text-brand-lime">
                {location.malayalamName}
              </span>
            </div>

            <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight max-w-4xl">
              {location.heroTitle}
            </h1>
            <p className="mt-3 text-neutral-300 max-w-2xl text-base sm:text-lg">
              {location.heroSubtitle}
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="clay-obsidian rounded-[30px] p-2.5">
              <img
                src="/images/clay-kerala-map.jpg"
                alt={`3D Clay Map for ${location.city}`}
                className="w-full h-56 sm:h-64 rounded-[22px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7 space-y-8">
          {/* AEO Answer-First Summary */}
          <div className="clay-tint rounded-[26px] p-5">
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-brand-olive mb-2">
              {location.city} Digital Overview
            </div>
            <p className="text-sm text-brand-ink leading-relaxed font-medium">
              {location.answerFirstSummary}
            </p>
          </div>

          <div className="clay-card rounded-[28px] p-6">
            <h2 className="text-lg font-extrabold text-brand-ink mb-2">
              Local Market Reality in {location.city}
            </h2>
            <p className="text-sm text-brand-slate leading-relaxed">{location.localInsight}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {location.topIndustries.map((ind) => (
                <span
                  key={ind}
                  className="clay-pill rounded-full px-3.5 py-1 text-xs font-semibold text-brand-ink"
                >
                  {ind}
                </span>
              ))}
            </div>
          </div>

          <SimpleMarkdown content={location.body} />

          {/* Packages available in this city */}
          <div>
            <h2 className="text-xl font-extrabold text-brand-ink mb-4">
              Packages Available in {location.city}
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {services.map((s) => (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  className="clay-card-sm clay-press rounded-[24px] p-5"
                >
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="font-bold text-brand-olive">{s.tierTag}</span>
                    <span className="text-brand-slate">{s.deliveryDays}</span>
                  </div>
                  <div className="mt-1.5 font-extrabold text-brand-ink">{s.title}</div>
                  <div className="mt-1 text-sm font-extrabold text-brand-olive">{s.priceLabel}</div>
                </Link>
              ))}
            </div>
          </div>

          {/* Local FAQs */}
          <div className="space-y-3">
            <h2 className="text-2xl font-extrabold text-brand-ink">
              {location.city} Web Design FAQs
            </h2>
            {location.faqs.map((faq) => (
              <details
                key={faq.question}
                className="clay-card-sm rounded-[22px] p-5"
              >
                <summary className="cursor-pointer font-bold text-sm text-brand-ink">
                  {faq.question}
                </summary>
                <p className="mt-2.5 text-sm text-brand-slate leading-relaxed">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>

        <aside className="lg:col-span-5 space-y-6">
          <div className="clay-card rounded-[32px] p-6 sm:p-7 sticky top-24">
            <span className="text-xs font-mono font-bold text-brand-olive uppercase">
              Serving {location.city} &amp; {location.nearbyHubs.slice(0, 3).join(', ')}
            </span>
            <h2 className="mt-1 text-xl font-extrabold text-brand-ink">
              Start Your {location.city} Business Build
            </h2>
            <p className="mt-1 mb-4 text-xs text-brand-slate">
              Static sites from ₹999, business websites from ₹2,999, e-commerce from ₹4,999 &amp;
              custom software from ₹9,999. Hosting &amp; domain separate.
            </p>
            <LeadCaptureForm
              defaultDistrict={`${location.city} / ${location.district}`}
              whatsappNumber={settings?.whatsappNumber}
              compact
            />

            <div className="mt-6 pt-5 border-t border-brand-border">
              <div className="text-xs font-mono uppercase text-brand-slate mb-2">
                Commercial Hubs Covered
              </div>
              <div className="flex flex-wrap gap-1.5 mb-4">
                {location.nearbyHubs.map((hub) => (
                  <span
                    key={hub}
                    className="rounded-md bg-brand-tint/60 px-2 py-0.5 text-[11px] font-medium text-brand-olive"
                  >
                    {hub}
                  </span>
                ))}
              </div>
              <div className="text-xs font-mono uppercase text-brand-slate mb-2">
                Other Kerala Districts
              </div>
              <div className="flex flex-wrap gap-x-3 gap-y-1.5">
                {allLocations
                  .filter((l) => l.slug !== location.slug)
                  .map((l) => (
                    <Link
                      key={l.slug}
                      href={`/kerala/${l.slug}`}
                      className="text-xs text-brand-slate hover:text-brand-olive inline-flex items-center gap-0.5"
                    >
                      {l.city} <ArrowRight className="h-3 w-3" />
                    </Link>
                  ))}
              </div>
            </div>
          </div>
        </aside>
      </section>
    </>
  );
}
