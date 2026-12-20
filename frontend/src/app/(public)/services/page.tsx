import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, CheckCircle2, Clock } from 'lucide-react';
import { fetchServerJson } from '@/lib/api';
import { ProjectItem, ServiceItem } from '@/lib/types';

export const dynamic = 'force-dynamic';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://malayaliexe.in';

export const metadata: Metadata = {
  title: 'Services | Websites, E-commerce, Custom Software, CRM & SEO',
  description:
    'Explore all six Malayali.exe disciplines: Website Development (from ₹999), E-commerce (from ₹4,999), Custom Web Software (from ₹9,999), CRM & Meta Automation, SEO/AEO/GEO, and UI/UX Design.',
  alternates: { canonical: `${SITE_URL}/services` },
};

export default async function ServicesOverviewPage() {
  const data = await fetchServerJson<{ services: ServiceItem[]; projects: ProjectItem[] }>(
    '/public/services'
  );
  const all = data?.services || [];
  const disciplines = all.filter((s) => s.serviceType === 'discipline');
  const packages = all.filter((s) => s.serviceType !== 'discipline');

  return (
    <>
      <section className="bg-[#121512] text-white py-16 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="clay-pill-dark inline-block rounded-full px-4 py-1 text-xs font-mono uppercase tracking-wider text-brand-lime font-semibold">
            SERVICES • ENGINEERING &amp; DESIGN CAPABILITIES
          </div>
          <h1 className="mt-4 text-4xl sm:text-5xl font-extrabold tracking-tight max-w-3xl">
            Lean freelance builds across six disciplines.
          </h1>
          <p className="mt-3 text-sm sm:text-base text-neutral-300 max-w-2xl leading-relaxed">
            ₹999 static sites in 1–3 days up to custom MERN CRM &amp; automation. Hosting &amp;
            domain billed separately at actuals.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 space-y-10">
        <div>
          <div className="clay-pill inline-block rounded-full px-3.5 py-1 text-xs font-mono uppercase tracking-wider text-brand-olive font-bold">
            CORE SERVICE DISCIPLINES
          </div>
          <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold text-brand-ink">
            Explore each capability
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {disciplines.map((s) => (
            <div
              key={s.slug}
              className="clay-card clay-press rounded-[30px] p-6 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="clay-tint rounded-full px-3 py-0.5 text-brand-olive font-bold">
                    {s.tierTag}
                  </span>
                  <span className="text-brand-slate inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" /> {s.deliveryDays}
                  </span>
                </div>
                <div>
                  <h3 className="text-xl font-extrabold text-brand-ink">{s.title}</h3>
                  {s.malayalamTitle && (
                    <div className="font-malayalam text-xs text-brand-olive mt-0.5">
                      {s.malayalamTitle}
                    </div>
                  )}
                </div>
                <p className="text-xs text-brand-slate leading-relaxed line-clamp-2">
                  {s.shortTagline}
                </p>

                {s.whatWeBuild && s.whatWeBuild.length > 0 && (
                  <ul className="space-y-1.5 border-t border-brand-border/60 pt-3 text-xs text-brand-ink">
                    {s.whatWeBuild.slice(0, 3).map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="h-3.5 w-3.5 text-brand-olive shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="mt-6 pt-4 border-t border-brand-border/60 flex items-center justify-between text-xs font-mono">
                <span className="font-extrabold text-brand-ink">{s.priceLabel}</span>
                <Link
                  href={`/services/${s.slug}`}
                  className="clay-pill rounded-full px-3 py-1 inline-flex items-center gap-1 font-bold text-brand-olive"
                >
                  Scope <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="clay-pill inline-block rounded-full px-3.5 py-1 text-xs font-mono uppercase tracking-wider text-brand-olive font-bold">
                PACKAGE TIERS (HOSTING SEPARATE)
              </div>
              <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold text-brand-ink">
                Transparent Starting Rates
              </h2>
            </div>
            <Link
              href="/#estimator"
              className="clay-pill clay-press rounded-full px-4 py-2 text-xs font-bold text-brand-olive self-start sm:self-auto"
            >
              Interactive Estimator →
            </Link>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {packages.map((pkg) => (
              <Link
                key={pkg.slug}
                href={`/services/${pkg.slug}`}
                className="group clay-card-sm clay-press rounded-[28px] p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="font-bold text-brand-olive">{pkg.tierTag}</span>
                    <span className="text-brand-slate">{pkg.deliveryDays}</span>
                  </div>
                  <div className="mt-3 text-2xl font-extrabold text-brand-ink">
                    {pkg.priceLabel}
                  </div>
                  <h3 className="mt-1 text-sm font-bold text-brand-ink group-hover:text-brand-olive">
                    {pkg.title}
                  </h3>
                </div>
                <div className="mt-4 pt-3 border-t border-brand-border/60 text-xs font-mono text-brand-olive flex items-center justify-between">
                  <span>Hosting separate</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
