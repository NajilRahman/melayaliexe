import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CheckCircle2, Clock, ArrowLeft, ArrowUpRight } from 'lucide-react';
import { fetchServerJson } from '@/lib/api';
import { LocationItem, ProjectItem, ServiceItem, SiteSettingsItem } from '@/lib/types';
import { buildServiceGraph } from '@/lib/seo-schema';
import { JsonLd } from '@/components/seo/JsonLd';
import { SimpleMarkdown } from '@/components/public/SimpleMarkdown';
import { LeadCaptureForm } from '@/components/public/LeadCaptureForm';
import { ProjectHardwareStage } from '@/components/public/DeviceMockups';

export const dynamic = 'force-dynamic';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://malayaliexe.in';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = await fetchServerJson<{ service: ServiceItem }>(`/public/services/${slug}`);
  if (!data?.service) {
    return { title: 'Service Not Found' };
  }
  return {
    title: data.service.metaTitle,
    description: data.service.metaDescription,
    keywords: data.service.keywords,
    alternates: { canonical: `${SITE_URL}/services/${data.service.slug}` },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = await fetchServerJson<{
    service: ServiceItem;
    allServices: ServiceItem[];
    locations: LocationItem[];
    settings: SiteSettingsItem | null;
    relatedProjects?: ProjectItem[];
  }>(`/public/services/${slug}`);

  if (!data?.service) notFound();
  const { service, allServices, locations, settings, relatedProjects = [] } = data;
  const schema = buildServiceGraph(service, settings);

  return (
    <>
      <JsonLd data={schema} />
      <section className="bg-[#121512] text-white py-14 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/services"
            className="clay-pill-dark clay-press inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-mono text-neutral-300 hover:text-brand-lime"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> All Services
          </Link>
          <div className="mt-5 flex flex-wrap items-center gap-3 text-xs font-mono">
            <span className="clay-lime rounded-full px-3.5 py-1 font-extrabold">
              {service.tierTag}
            </span>
            <span className="clay-pill-dark rounded-full px-3 py-1 inline-flex items-center gap-1.5 text-neutral-200">
              <Clock className="h-3.5 w-3.5 text-brand-lime" /> {service.deliveryDays}
            </span>
            <span className="text-brand-lime font-bold">{service.priceLabel}</span>
            <span className="text-neutral-400">Hosting &amp; domain separate</span>
          </div>
          <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight max-w-4xl">
            {service.title}
          </h1>
          {service.malayalamTitle && (
            <p className="mt-2 font-malayalam text-base text-brand-lime/90">
              {service.malayalamTitle}
            </p>
          )}
          <p className="mt-3 text-neutral-300 max-w-2xl text-base sm:text-lg">
            {service.shortTagline}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7 space-y-8">
          <div className="clay-tint rounded-[26px] p-5">
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-brand-olive mb-2">
              Quick Overview
            </div>
            <p className="text-sm text-brand-ink leading-relaxed font-medium">
              {service.answerFirstSummary}
            </p>
          </div>

          <SimpleMarkdown content={service.body} />

          {service.whatWeBuild && service.whatWeBuild.length > 0 && (
            <div className="clay-card rounded-[30px] p-6">
              <h2 className="text-xs font-mono uppercase tracking-wider font-bold text-brand-olive mb-4">
                What We Build
              </h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {service.whatWeBuild.map((item) => (
                  <div
                    key={item}
                    className="clay-card-sm flex items-start gap-2.5 rounded-[20px] p-3.5 text-xs font-medium text-brand-ink"
                  >
                    <CheckCircle2 className="h-4 w-4 text-brand-olive shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="grid gap-6 sm:grid-cols-2">
            <div className="clay-card rounded-[30px] p-6">
              <h2 className="text-xs font-mono uppercase tracking-wider font-bold text-brand-ink mb-3">
                Features &amp; Standards
              </h2>
              <ul className="space-y-2 text-sm text-brand-slate">
                {service.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-brand-olive shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="clay-card rounded-[30px] p-6 space-y-4">
              <div>
                <h2 className="text-xs font-mono uppercase tracking-wider font-bold text-brand-ink mb-2">
                  Deliverables
                </h2>
                <ul className="space-y-1.5 text-xs text-brand-slate">
                  {service.deliverables.map((d) => (
                    <li key={d}>• {d}</li>
                  ))}
                </ul>
              </div>

              {service.technologies && service.technologies.length > 0 && (
                <div className="pt-3 border-t border-brand-border/60">
                  <h3 className="text-xs font-mono uppercase tracking-wider font-bold text-brand-ink mb-2">
                    Technologies
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {service.technologies.map((t) => (
                      <span
                        key={t}
                        className="clay-pill rounded-full px-3 py-0.5 text-[11px] font-mono text-brand-ink font-semibold"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {relatedProjects.length > 0 && (
            <div className="space-y-4">
              <h2 className="text-xl font-extrabold text-brand-ink">
                Related Concept &amp; Studio Previews
              </h2>
              <div className="grid gap-5 sm:grid-cols-2">
                {relatedProjects.map((proj) => (
                  <Link
                    key={proj.slug}
                    href={`/work/${proj.slug}`}
                    className="group clay-card clay-press rounded-[30px] overflow-hidden flex flex-col justify-between p-3"
                  >
                    <div className="clay-stage rounded-[22px] p-5 flex items-center justify-center min-h-[200px]">
                      <ProjectHardwareStage
                        category={proj.category}
                        props={{
                          brandName: proj.title.split('—')[0]?.trim() || proj.title,
                          tag: proj.district,
                          headline: proj.industry,
                          ctaLabel: 'Explore',
                          image: proj.heroImage,
                          chips: proj.techStack.slice(0, 2),
                        }}
                      />
                    </div>
                    <div className="p-4">
                      <div className="text-[11px] font-mono uppercase text-brand-olive font-bold">
                        {proj.projectKind === 'concept' ? 'Concept Showcase' : 'Client Work'} •{' '}
                        {proj.district}
                      </div>
                      <div className="mt-1 text-sm font-extrabold text-brand-ink group-hover:text-brand-olive flex items-center justify-between gap-2">
                        <span>{proj.title}</span>
                        <ArrowUpRight className="h-4 w-4 shrink-0" />
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="space-y-3">
            <h2 className="text-2xl font-extrabold text-brand-ink">Frequently Asked Questions</h2>
            {service.faqs.map((faq) => (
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
            <div className="text-xs font-mono font-bold text-brand-olive uppercase">
              Enquire About {service.title}
            </div>
            <h2 className="mt-1 text-xl font-extrabold text-brand-ink">
              {service.priceLabel} • {service.deliveryDays}
            </h2>
            <p className="mt-1 mb-4 text-xs text-brand-slate">
              Hosting &amp; domain billed separately. Share your requirements for a clear plan.
            </p>
            <LeadCaptureForm
              defaultService={`${service.title} (${service.priceLabel})`}
              whatsappNumber={settings?.whatsappNumber}
              compact
            />

            <div className="mt-6 pt-5 border-t border-brand-border">
              <div className="text-xs font-mono uppercase text-brand-slate mb-2">
                Explore Other Services
              </div>
              <div className="flex flex-wrap gap-2">
                {allServices
                  .filter((s) => s.slug !== service.slug)
                  .slice(0, 6)
                  .map((s) => (
                    <Link
                      key={s.slug}
                      href={`/services/${s.slug}`}
                      className="rounded-full border border-brand-border px-3 py-1 text-xs font-medium hover:border-brand-olive"
                    >
                      {s.title}
                    </Link>
                  ))}
              </div>
              <div className="text-xs font-mono uppercase text-brand-slate mt-4 mb-2">
                Serving Across Kerala
              </div>
              <div className="flex flex-wrap gap-2">
                {locations.slice(0, 8).map((loc) => (
                  <Link
                    key={loc.slug}
                    href={`/kerala/${loc.slug}`}
                    className="text-xs text-brand-olive hover:underline"
                  >
                    {loc.city}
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
