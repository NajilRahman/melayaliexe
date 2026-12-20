import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, CheckCircle2, Monitor, Smartphone } from 'lucide-react';
import { fetchServerJson } from '@/lib/api';
import { ProjectItem, SiteSettingsItem } from '@/lib/types';
import { buildBreadcrumbSchema } from '@/lib/seo-schema';
import { JsonLd } from '@/components/seo/JsonLd';
import {
  HighCraftLaptop,
  PhoneMockup,
  ProjectHardwareStage,
} from '@/components/public/DeviceMockups';

export const dynamic = 'force-dynamic';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://malayaliexe.in';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = await fetchServerJson<{ project: ProjectItem }>(`/public/projects/${slug}`);
  if (!data?.project) return { title: 'Project Not Found' };
  return {
    title: data.project.title,
    description: data.project.summary,
    alternates: { canonical: `${SITE_URL}/work/${data.project.slug}` },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = await fetchServerJson<{
    project: ProjectItem;
    relatedProjects?: ProjectItem[];
    settings?: SiteSettingsItem | null;
  }>(`/public/projects/${slug}`);
  if (!data?.project) notFound();

  const p = data.project;
  const related = data.relatedProjects || [];
  const isConcept = p.projectKind !== 'client';

  const breadcrumb = buildBreadcrumbSchema(
    [
      { name: 'Home', url: '/' },
      { name: 'Work', url: '/work' },
      { name: p.title, url: `/work/${p.slug}` },
    ],
    SITE_URL
  );

  return (
    <>
      <JsonLd data={{ '@context': 'https://schema.org', ...breadcrumb }} />

      <section className="bg-[#121512] text-white border-b border-white/10 py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6 space-y-5 min-w-0">
            <Link
              href="/work"
              className="clay-pill-dark clay-press inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-mono text-neutral-300 hover:text-brand-lime"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back to Work
            </Link>

            <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono">
              <span className="clay-lime rounded-full px-3.5 py-1 font-extrabold">
                {isConcept ? 'Concept Showcase' : 'Client Project'}
              </span>
              <span className="clay-pill-dark rounded-full px-3 py-1 text-neutral-200">
                {p.category}
              </span>
              <span className="text-neutral-400">{p.district}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.1]">
              {p.title}
            </h1>
            <p className="text-sm sm:text-base text-neutral-300 leading-relaxed max-w-xl">
              {p.summary}
            </p>
          </div>

          <div className="lg:col-span-6 min-w-0 flex items-center justify-center">
            <ProjectHardwareStage
              category={p.category}
              props={{
                brandName: p.title.split('—')[0]?.trim() || p.title,
                tag: `${p.district} • ${p.industry}`,
                headline: p.title.split('—')[1]?.trim() || p.title,
                ctaLabel: 'Explore',
                image: p.heroImage || '/images/concept-cafe.jpg',
                chips: p.techStack.slice(0, 3),
              }}
            />
          </div>
        </div>
      </section>

      <article className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 space-y-12">
        <div className="clay-card rounded-[28px] p-6 grid grid-cols-2 sm:grid-cols-4 gap-6 text-xs">
          <div>
            <div className="font-mono uppercase text-brand-slate">Classification</div>
            <div className="font-bold text-brand-ink mt-1">
              {isConcept ? 'Studio Concept Prototype' : p.clientName}
            </div>
          </div>
          <div>
            <div className="font-mono uppercase text-brand-slate">Category</div>
            <div className="font-bold text-brand-ink mt-1">{p.category}</div>
          </div>
          <div>
            <div className="font-mono uppercase text-brand-slate">Location Context</div>
            <div className="font-bold text-brand-ink mt-1">{p.district}</div>
          </div>
          <div>
            <div className="font-mono uppercase text-brand-slate">Architecture Tier</div>
            <div className="font-bold text-brand-olive mt-1">{p.tierTag}</div>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="clay-card rounded-[30px] p-6 space-y-4">
            <div className="text-xs font-mono uppercase tracking-wider text-brand-olive font-bold">
              01 // Project Objectives
            </div>
            <ul className="space-y-2.5 text-sm text-brand-slate">
              {(p.objectives && p.objectives.length > 0 ? p.objectives : [p.solution]).map(
                (obj) => (
                  <li key={obj} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-brand-olive shrink-0 mt-0.5" />
                    <span>{obj}</span>
                  </li>
                )
              )}
            </ul>
          </div>

          <div className="clay-card rounded-[30px] p-6 space-y-3">
            <div className="text-xs font-mono uppercase tracking-wider text-brand-olive font-bold">
              02 // Problem &amp; Challenge
            </div>
            <p className="text-sm text-brand-slate leading-relaxed">{p.challenge}</p>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="clay-card-sm rounded-[30px] p-6 space-y-3">
            <div className="text-xs font-mono uppercase tracking-wider text-brand-olive font-bold">
              03 // Design Approach
            </div>
            <p className="text-sm text-brand-ink leading-relaxed">{p.designApproach || p.summary}</p>
          </div>

          <div className="clay-card-sm rounded-[30px] p-6 space-y-3">
            <div className="text-xs font-mono uppercase tracking-wider text-brand-olive font-bold">
              04 // Development Approach
            </div>
            <p className="text-sm text-brand-ink leading-relaxed">
              {p.developmentApproach || p.solution}
            </p>
          </div>
        </div>

        <div className="space-y-5">
          <div className="text-xs font-mono uppercase tracking-wider text-brand-olive font-bold">
            05 // Responsive System Previews (Desktop &amp; Mobile)
          </div>
          <div className="grid gap-6 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-8 clay-stage rounded-[32px] p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="flex items-center justify-between text-xs font-mono text-brand-slate">
                <span className="clay-pill rounded-full px-3 py-1 inline-flex items-center gap-1.5 font-semibold text-brand-ink">
                  <Monitor className="h-3.5 w-3.5 text-brand-olive" /> Desktop (1440px)
                </span>
                <span className="font-bold text-brand-olive">{p.tierTag}</span>
              </div>
              <HighCraftLaptop
                brandName={p.title.split('—')[0]?.trim() || p.title}
                tag={p.district}
                headline={p.title.split('—')[1]?.trim() || p.title}
                ctaLabel="Explore"
                image={p.desktopPreviewImage || p.heroImage}
                chips={p.techStack.slice(0, 3)}
              />
            </div>

            <div className="lg:col-span-4 clay-stage rounded-[32px] p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="flex items-center justify-between text-xs font-mono text-brand-slate">
                <span className="clay-pill rounded-full px-3 py-1 inline-flex items-center gap-1.5 font-semibold text-brand-ink">
                  <Smartphone className="h-3.5 w-3.5 text-brand-olive" /> Mobile (390px)
                </span>
              </div>
              <div className="flex-1 flex items-center justify-center">
                <PhoneMockup
                  brandName={p.title.split('—')[0]?.trim() || p.title}
                  tag={p.industry}
                  headline={p.title.split('—')[1]?.trim() || p.title}
                  ctaLabel="WhatsApp"
                  image={p.mobilePreviewImage || p.heroImage}
                  chips={p.techStack.slice(0, 2)}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="clay-card rounded-[30px] p-6 space-y-4">
            <h2 className="text-xs font-mono uppercase tracking-wider text-brand-olive font-bold">
              06 // Technology Stack
            </h2>
            <div className="flex flex-wrap gap-2">
              {p.techStack.map((tech) => (
                <span
                  key={tech}
                  className="clay-pill rounded-full px-3.5 py-1 text-xs font-mono font-bold text-brand-ink"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="clay-card rounded-[30px] p-6 space-y-4">
            <h2 className="text-xs font-mono uppercase tracking-wider text-brand-olive font-bold">
              {p.actualOutcomes && p.actualOutcomes.length > 0
                ? '07 // Verified Capabilities & Outcomes'
                : '07 // Prototype Benchmark Note'}
            </h2>
            {p.actualOutcomes && p.actualOutcomes.length > 0 ? (
              <ul className="space-y-2 text-sm text-brand-ink">
                {p.actualOutcomes.map((out) => (
                  <li key={out} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-brand-olive shrink-0 mt-0.5" />
                    <span>{out}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-brand-slate leading-relaxed">
                This is a transparent <strong>Studio Concept Showcase</strong> built to demonstrate
                UI architecture, mobile ergonomics, and SEO schema for {p.industry} businesses in{' '}
                {p.district}. No synthetic client revenue or percentage metrics are claimed.
              </p>
            )}
          </div>
        </div>

        <div className="clay-obsidian rounded-[32px] text-white p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1">
            <div className="text-xs font-mono uppercase tracking-wider text-brand-lime font-semibold">
              Build Something Similar
            </div>
            <h3 className="text-2xl font-extrabold">
              Ready to adapt this {p.category} architecture?
            </h3>
            <p className="text-xs text-neutral-300">
              Built under {p.tierTag} — hosting &amp; domain billed separately at actuals.
            </p>
          </div>
          <Link
            href="/contact"
            className="clay-lime clay-press inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-xs font-extrabold shrink-0"
          >
            Start a Similar Project <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {related.length > 0 && (
          <div className="space-y-6 pt-4">
            <h2 className="text-2xl font-extrabold text-brand-ink">Related Work &amp; Concepts</h2>
            <div className="grid gap-6 md:grid-cols-3">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/work/${rel.slug}`}
                  className="group clay-card clay-press rounded-[30px] overflow-hidden flex flex-col justify-between p-3"
                >
                  <div className="clay-stage rounded-[22px] p-5 flex items-center justify-center min-h-[190px]">
                    <ProjectHardwareStage
                      category={rel.category}
                      props={{
                        brandName: rel.title.split('—')[0]?.trim() || rel.title,
                        tag: rel.district,
                        headline: rel.industry,
                        ctaLabel: 'Explore',
                        image: rel.heroImage,
                        chips: rel.techStack.slice(0, 2),
                      }}
                    />
                  </div>
                  <div className="p-4 space-y-1">
                    <div className="text-[11px] font-mono uppercase text-brand-olive font-bold">
                      {rel.category} • {rel.district}
                    </div>
                    <h3 className="text-sm font-extrabold text-brand-ink group-hover:text-brand-olive">
                      {rel.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </article>
    </>
  );
}
