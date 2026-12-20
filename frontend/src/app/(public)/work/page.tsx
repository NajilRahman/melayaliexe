import type { Metadata } from 'next';
import { fetchServerJson } from '@/lib/api';
import { ProjectItem } from '@/lib/types';
import { WorkExplorer } from '@/components/public/WorkExplorer';

export const dynamic = 'force-dynamic';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://malayaliexe.in';

export const metadata: Metadata = {
  title: 'Selected Work & Concept Case Studies',
  description:
    'Explore Malayali.exe studio prototypes, live MERN reference systems, and Kerala industry website concepts across Websites, E-commerce, Software, and UI/UX.',
  alternates: { canonical: `${SITE_URL}/work` },
};

export default async function WorkPage() {
  const data = await fetchServerJson<{ projects: ProjectItem[] }>('/public/projects');
  const projects = data?.projects || [];

  return (
    <>
      <section className="bg-[#121512] text-white py-16 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="clay-pill-dark inline-block rounded-full px-4 py-1 text-xs font-mono uppercase tracking-wider text-brand-lime font-semibold">
            SELECTED WORK • CLAY CONCEPTS &amp; BUILDS
          </div>
          <h1 className="mt-4 text-4xl sm:text-5xl font-extrabold tracking-tight max-w-3xl">
            Crafted across desktop, tablet &amp; mobile.
          </h1>
          <p className="mt-3 text-sm sm:text-base text-neutral-300 max-w-2xl leading-relaxed">
            Transparent Studio Concept Prototypes and internal production systems built for speed
            and conversion.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <WorkExplorer projects={projects} />
      </section>
    </>
  );
}
