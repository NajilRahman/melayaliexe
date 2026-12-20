import React from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, CheckCircle2, Clock, MapPin } from 'lucide-react';
import { fetchServerJson } from '@/lib/api';
import {
  BlogPostItem,
  EstimatorConfigItem,
  LocationItem,
  ProjectItem,
  ServiceItem,
  SiteSettingsItem,
} from '@/lib/types';
import { buildFaqSchema, buildOrganizationSchema } from '@/lib/seo-schema';
import { JsonLd } from '@/components/seo/JsonLd';
import { ClayScrollCinema } from '@/components/public/ClayScrollCinema';
import { ConceptShowcaseSwitcher } from '@/components/public/ConceptShowcaseSwitcher';
import { ProjectHardwareStage } from '@/components/public/DeviceMockups';
import { ChayaEstimator } from '@/components/public/ChayaEstimator';
import { LeadCaptureForm } from '@/components/public/LeadCaptureForm';
import { SpatialClayAssembly } from '@/components/public/SpatialClayAssembly';
import { GsapStaggerGroup, RevealBlock } from '@/components/motion/MotionPrimitives';

export const dynamic = 'force-dynamic';

const HOME_FAQS = [
  {
    question: 'What is included in the ₹999 website package?',
    answer:
      'Starter.exe begins at ₹999 for a clean static or multi-section starter website delivered in 1–3 working days. Hosting and domain are billed separately.',
  },
  {
    question: 'What are your rates for business websites, e-commerce, and custom CRM software?',
    answer:
      'Business websites with SEO & CMS start at ₹2,999, e-commerce stores start at ₹4,999, and custom MERN software or CRMs start at ₹9,999. Hosting and domain separate.',
  },
  {
    question: 'How does Malayali.exe help Kerala businesses get found on Google & AI search?',
    answer:
      'We build fast mobile-first pages with clear local Kerala district coverage and structured business information so search engines and AI assistants can accurately recommend you.',
  },
  {
    question: 'What kind of projects do you build?',
    answer:
      'Everything from single-page café and clinic websites starting at ₹999 to commission-free D2C stores (₹4,999+) and custom WhatsApp/CRM automation tools (₹9,999+).',
  },
];

export default async function HomePage() {
  const data = await fetchServerJson<{
    settings: SiteSettingsItem | null;
    services: ServiceItem[];
    packages?: ServiceItem[];
    disciplines?: ServiceItem[];
    locations: LocationItem[];
    projects: ProjectItem[];
    posts: BlogPostItem[];
    estimatorConfig?: EstimatorConfigItem | null;
  }>('/public/home');

  const settings = data?.settings;
  const hc = settings?.homeContent;
  const packages = data?.packages?.length ? data.packages : data?.services || [];
  const disciplines = data?.disciplines || [];
  const locations = data?.locations || [];
  const projects = data?.projects || [];
  const posts = data?.posts || [];
  const testimonials = settings?.testimonials || [];
  const activeFaqs =
    hc?.homeFaqs && hc.homeFaqs.length > 0 ? hc.homeFaqs : HOME_FAQS;

  const orgSchema = buildOrganizationSchema(settings);
  const faqSchema = buildFaqSchema(activeFaqs);

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [orgSchema, ...(faqSchema ? [faqSchema] : [])],
        }}
      />

      {/* 01 — Scroll-Scrubbed 3D Clay Cinema Hero */}
      <ClayScrollCinema settings={settings} />

      {/* 02 — Concise Freelance Pricing Grid */}
      <section id="services" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <RevealBlock>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-brand-olive font-bold">
                {hc?.pricingEyebrow || 'PRICING • HOSTING & DOMAIN SEPARATE'}
              </div>
              <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-brand-ink">
                {hc?.pricingHeadline || 'Start at ₹999. Scale to Custom Software.'}
              </h2>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-olive hover:underline"
            >
              Custom Quote <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </RevealBlock>

        <GsapStaggerGroup className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {packages.map((service, idx) => {
            const isHeroTier = idx === 1;
            return (
              <div
                key={service._id || service.slug}
                className={`clay-press flex flex-col justify-between rounded-[28px] p-6 ${
                  isHeroTier ? 'clay-obsidian text-white' : 'clay-card text-brand-ink'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs font-mono">
                    <span
                      className={`font-bold ${
                        isHeroTier ? 'text-brand-lime' : 'text-brand-olive'
                      }`}
                    >
                      {service.tierTag}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 ${
                        isHeroTier ? 'text-neutral-300' : 'text-brand-slate'
                      }`}
                    >
                      <Clock className="h-3.5 w-3.5" /> {service.deliveryDays}
                    </span>
                  </div>

                  <div className="mt-5">
                    <div className="text-3xl font-extrabold tracking-tight">
                      {service.priceLabel}
                    </div>
                    <h3 className="mt-2 text-base font-bold leading-snug">{service.title}</h3>
                  </div>

                  <ul className="mt-5 space-y-2 border-t border-current/10 pt-4 text-xs">
                    {service.features.slice(0, 3).map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <CheckCircle2
                          className={`h-4 w-4 shrink-0 mt-0.5 ${
                            isHeroTier ? 'text-brand-lime' : 'text-brand-olive'
                          }`}
                        />
                        <span className={isHeroTier ? 'text-neutral-200' : 'text-brand-slate'}>
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={`/services/${service.slug}`}
                  className={`clay-press mt-6 inline-flex w-full items-center justify-center gap-1.5 rounded-2xl px-4 py-2.5 text-xs font-extrabold ${
                    isHeroTier ? 'clay-lime' : 'clay-btn-secondary'
                  }`}
                >
                  Details <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            );
          })}
        </GsapStaggerGroup>
      </section>

      {/* 03 — Open 3D Spatial Flying Build Assembly */}
      <SpatialClayAssembly
        eyebrow={hc?.spatialEyebrow}
        headline={hc?.spatialHeadline}
        subtitle={hc?.spatialSubtitle}
        cards={hc?.spatialCards}
      />

      {/* 04 — Selected Work (Clay Stage Multi-Device Showcase) */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealBlock>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-brand-olive font-bold">
                  {hc?.workEyebrow || 'SELECTED CONCEPTS & BUILDS'}
                </div>
                <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-brand-ink">
                  {hc?.workHeadline || 'Crafted in clay. Built for speed.'}
                </h2>
              </div>
              <Link
                href="/work"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-olive hover:underline self-start md:self-auto"
              >
                All Projects <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </RevealBlock>

          <ConceptShowcaseSwitcher showcases={settings?.heroShowcases} />

          <GsapStaggerGroup className="grid gap-6 md:grid-cols-2">
            {projects.slice(0, 4).map((project) => {
              const shortTitle = project.title.split('—')[0]?.trim() || project.title;
              return (
                <Link
                  key={project.slug}
                  href={`/work/${project.slug}`}
                  className="group clay-card clay-press rounded-[28px] overflow-hidden flex flex-col justify-between p-4 sm:p-5"
                >
                  <div className="clay-stage rounded-[20px] p-5 sm:p-7">
                    <div className="flex items-center justify-between text-xs font-mono mb-5">
                      <span className="font-bold text-brand-olive uppercase">
                        {project.projectKind === 'concept' ? 'Concept' : 'Client'} • {project.category}
                      </span>
                      <span className="text-brand-slate font-semibold">{project.district}</span>
                    </div>

                    <div className="py-2">
                      <ProjectHardwareStage
                        category={project.category}
                        props={{
                          brandName: shortTitle,
                          tag: project.district,
                          headline: project.title.split('—')[1]?.trim() || shortTitle,
                          ctaLabel: 'Open',
                          image: project.heroImage || '/images/concept-cafe.jpg',
                          chips: project.techStack.slice(0, 3),
                          lightScreen: project.category === 'UI/UX',
                        }}
                      />
                    </div>
                  </div>

                  <div className="mt-4 px-2 pt-2 flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <h3 className="text-base sm:text-lg font-extrabold text-brand-ink group-hover:text-brand-olive truncate">
                        {project.title}
                      </h3>
                      <p className="text-xs text-brand-slate truncate mt-0.5">
                        {project.techStack.slice(0, 3).join(' • ')}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-brand-olive shrink-0">
                      View <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </GsapStaggerGroup>
        </div>
      </section>

      {/* 05 — 6 Core Capabilities */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <RevealBlock>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-brand-olive font-bold">
                {hc?.capabilitiesEyebrow || 'CAPABILITIES'}
              </div>
              <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-brand-ink">
                {hc?.capabilitiesHeadline || 'Six core services. Zero bloat.'}
              </h2>
            </div>
            <Link
              href="/services"
              className="text-sm font-bold text-brand-olive hover:underline inline-flex items-center gap-1 self-start md:self-auto"
            >
              All Services <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </RevealBlock>

        <GsapStaggerGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {disciplines.map((d) => (
            <Link
              key={d.slug}
              href={`/services/${d.slug}`}
              className="group clay-card-sm clay-press rounded-[24px] p-5 flex items-center justify-between gap-4"
            >
              <div className="min-w-0">
                <div className="text-[11px] font-mono text-brand-olive font-bold">
                  {d.priceLabel}
                </div>
                <h3 className="mt-1 text-base font-extrabold text-brand-ink group-hover:text-brand-olive truncate">
                  {d.title}
                </h3>
              </div>
              <ArrowUpRight className="h-4 w-4 text-brand-slate group-hover:text-brand-olive shrink-0" />
            </Link>
          ))}
        </GsapStaggerGroup>
      </section>

      {/* 06 — Interactive Project Estimator */}
      <RevealBlock>
        <ChayaEstimator
          whatsappNumber={settings?.whatsappNumber}
          config={data?.estimatorConfig}
        />
      </RevealBlock>

      {/* 07 — Kerala 14-District Clay Coverage */}
      <section id="kerala-coverage" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <RevealBlock>
          <div className="clay-card rounded-[30px] p-6 sm:p-10 grid gap-8 lg:grid-cols-12 items-center">
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.16em] text-brand-olive font-bold">
                <MapPin className="h-3.5 w-3.5" />
                {hc?.keralaEyebrow || 'ALL 14 KERALA DISTRICTS'}
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-brand-ink">
                {hc?.keralaHeadline || 'Local SEO engineered across Kerala.'}
              </h2>
              <div className="clay-stage rounded-[24px] overflow-hidden p-2">
                <img
                  src={hc?.keralaMapImage || '/images/clay-kerala-map.jpg'}
                  alt="Sculpted 3D clay diorama of Kerala districts"
                  className="w-full h-48 sm:h-56 object-cover rounded-[18px]"
                />
              </div>
            </div>

            <GsapStaggerGroup className="lg:col-span-7 grid gap-3 grid-cols-2 sm:grid-cols-3 md:grid-cols-4">
              {locations.map((loc) => (
                <Link
                  key={loc.slug}
                  href={`/kerala/${loc.slug}`}
                  className="group clay-card-sm clay-press rounded-[20px] p-3.5"
                >
                  <div className="text-sm font-bold text-brand-ink group-hover:text-brand-olive truncate">
                    {loc.city}
                  </div>
                  <div className="text-[11px] font-malayalam text-brand-slate truncate">
                    {loc.malayalamName}
                  </div>
                </Link>
              ))}
            </GsapStaggerGroup>
          </div>
        </RevealBlock>
      </section>

      {/* 08 — Studio & Guides Preview */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-12 items-start">
        <RevealBlock direction="left" className="lg:col-span-5">
          <div className="clay-obsidian rounded-[30px] text-white p-7 space-y-5">
            <div className="rounded-[22px] overflow-hidden border border-white/10">
              <img
                src={hc?.studioCardImage || '/images/studio-desk.jpg'}
                alt="Malayali.exe 3D Clay Studio Desk"
                className="w-full h-48 object-cover"
              />
            </div>
            <div className="space-y-2">
              <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-brand-lime font-bold">
                {hc?.studioCardEyebrow || 'INDEPENDENT STUDIO'}
              </div>
              <h2 className="text-2xl font-extrabold">
                {hc?.studioCardTitle || 'Direct engineering. Zero agency overhead.'}
              </h2>
              <p className="text-xs text-neutral-300 leading-relaxed">
                {hc?.studioCardBody ||
                  'Speak directly with the builder from brief to launch across Next.js, MERN, and Kerala SEO.'}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/studio"
                className="clay-lime clay-press rounded-2xl px-5 py-2.5 text-xs font-extrabold"
              >
                About Studio
              </Link>
              <Link
                href="/process"
                className="clay-btn-secondary-dark clay-press rounded-2xl px-5 py-2.5 text-xs font-semibold hover:text-brand-lime"
              >
                6-Step Process
              </Link>
            </div>
          </div>
        </RevealBlock>

        <RevealBlock direction="right" className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-extrabold text-brand-ink">
              {hc?.guidesHeadline || 'Kerala Business Guides'}
            </h2>
            <Link href="/guides" className="text-xs font-bold text-brand-olive hover:underline">
              All Guides →
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {posts.slice(0, 4).map((post) => (
              <Link
                key={post.slug}
                href={`/guides/${post.slug}`}
                className="group clay-card-sm clay-press rounded-[22px] p-4 space-y-2"
              >
                <div className="text-[11px] font-mono text-brand-olive font-bold">
                  {post.category} • {post.readingTimeMinutes} min
                </div>
                <h3 className="text-sm font-extrabold text-brand-ink group-hover:text-brand-olive line-clamp-2">
                  {post.title}
                </h3>
              </Link>
            ))}
          </div>

          <div className="pt-2 space-y-2.5">
            {activeFaqs.slice(0, 4).map((faq) => (
              <details
                key={faq.question}
                className="group clay-card-sm rounded-[20px] px-5 py-4"
              >
                <summary className="cursor-pointer list-none font-bold text-xs sm:text-sm text-brand-ink flex items-center justify-between gap-2">
                  {faq.question}
                  <span className="text-brand-olive font-mono text-base group-open:rotate-45 transition-transform shrink-0">
                    +
                  </span>
                </summary>
                <p className="mt-2.5 text-xs sm:text-sm text-brand-slate leading-relaxed">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </RevealBlock>
      </section>

      {testimonials.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 pb-6 sm:px-6 lg:px-8">
          <div className="grid gap-5 md:grid-cols-3">
            {testimonials.map((t, idx) => (
              <div key={`${t.name}-${idx}`} className="clay-card rounded-[26px] p-6 space-y-3">
                <p className="text-sm text-brand-ink leading-relaxed">“{t.quote}”</p>
                <div className="text-xs font-mono text-brand-olive font-bold">
                  {t.name} • {t.business} ({t.district})
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 09 — Final Project Brief */}
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <RevealBlock>
          <div className="clay-card rounded-[30px] p-6 sm:p-10">
            <div className="text-center mb-8">
              <div className="text-[11px] font-mono uppercase tracking-[0.16em] font-bold text-brand-olive">
                {hc?.ctaEyebrow || 'START YOUR PROJECT'}
              </div>
              <h2 className="mt-2 text-3xl font-extrabold text-brand-ink">
                {hc?.ctaHeadline || 'Ready to build? Send a quick brief.'}
              </h2>
            </div>
            <LeadCaptureForm whatsappNumber={settings?.whatsappNumber} compact />
          </div>
        </RevealBlock>
      </section>
    </>
  );
}
