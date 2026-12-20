import type { Metadata } from 'next';
import { fetchServerJson } from '@/lib/api';
import { BlogPostItem } from '@/lib/types';
import { GuidesExplorer } from '@/components/public/GuidesExplorer';

export const dynamic = 'force-dynamic';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://malayaliexe.in';

export const metadata: Metadata = {
  title: 'Knowledge Hub | Kerala Web Cost, SEO, AI Search & CRM Guides',
  description:
    'Search practical guides for Kerala business owners on website pricing, Google ranking, ChatGPT/AI discovery, e-commerce, and custom CRM software.',
  alternates: { canonical: `${SITE_URL}/guides` },
};

export default async function GuidesPage() {
  const data = await fetchServerJson<{ posts: BlogPostItem[] }>('/public/posts');
  const posts = data?.posts || [];

  return (
    <>
      <section className="bg-[#121512] text-white py-16 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="clay-pill-dark inline-block rounded-full px-4 py-1 text-xs font-mono uppercase tracking-wider text-brand-lime font-semibold">
            KNOWLEDGE HUB • SEO • AEO • GEO
          </div>
          <h1 className="mt-4 text-4xl sm:text-5xl font-extrabold tracking-tight max-w-3xl">
            Clear guides for Kerala business founders.
          </h1>
          <p className="mt-3 text-sm sm:text-base text-neutral-300 max-w-2xl leading-relaxed">
            Pricing comparisons, Google &amp; ChatGPT ranking playbooks, and CRM architecture notes.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <GuidesExplorer posts={posts} />
      </section>
    </>
  );
}
