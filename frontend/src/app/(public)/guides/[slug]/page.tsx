import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Clock } from 'lucide-react';
import { fetchServerJson } from '@/lib/api';
import { BlogPostItem, SiteSettingsItem } from '@/lib/types';
import { buildArticleGraph } from '@/lib/seo-schema';
import { JsonLd } from '@/components/seo/JsonLd';
import { SimpleMarkdown } from '@/components/public/SimpleMarkdown';

export const dynamic = 'force-dynamic';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://malayaliexe.in';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = await fetchServerJson<{ post: BlogPostItem }>(`/public/posts/${slug}`);
  if (!data?.post) return { title: 'Guide Not Found' };
  return {
    title: data.post.metaTitle,
    description: data.post.metaDescription,
    keywords: data.post.keywords,
    alternates: { canonical: `${SITE_URL}/guides/${data.post.slug}` },
  };
}

export default async function GuideDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = await fetchServerJson<{
    post: BlogPostItem;
    relatedPosts?: BlogPostItem[];
    settings: SiteSettingsItem | null;
  }>(`/public/posts/${slug}`);
  if (!data?.post) notFound();
  const { post, relatedPosts = [], settings } = data;
  const schema = buildArticleGraph(post, settings);

  return (
    <>
      <JsonLd data={schema} />
      <article className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8 space-y-8">
        <Link
          href="/guides"
          className="inline-flex items-center gap-1.5 text-xs font-mono text-brand-slate hover:text-brand-olive"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> All Knowledge Guides
        </Link>

        <div className="space-y-4">
          <div className="flex items-center gap-3 text-xs font-mono text-brand-olive font-semibold">
            <span className="font-bold uppercase">{post.category}</span>
            <span>•</span>
            <span className="inline-flex items-center gap-1 text-brand-slate">
              <Clock className="h-3.5 w-3.5" /> {post.readingTimeMinutes} min read
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-brand-ink">
            {post.title}
          </h1>
          {post.coverImage && (
            <div className="clay-card rounded-[32px] p-3">
              <img
                src={post.coverImage}
                alt={post.title}
                className="w-full h-64 sm:h-80 object-cover rounded-[24px]"
              />
            </div>
          )}
        </div>

        <div className="clay-tint rounded-[26px] p-5">
          <div className="text-xs font-mono font-bold uppercase tracking-wider text-brand-olive mb-2">
            Direct Summary
          </div>
          <p className="text-sm text-brand-ink leading-relaxed font-medium">
            {post.answerFirstSummary}
          </p>
        </div>

        <SimpleMarkdown content={post.body} />

        {post.faqs.length > 0 && (
          <div className="pt-4 space-y-3">
            <h2 className="text-2xl font-extrabold text-brand-ink">Quick FAQs</h2>
            {post.faqs.map((faq) => (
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
        )}

        <div className="clay-obsidian rounded-[32px] text-white p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-extrabold">Ready to launch your Kerala website?</h3>
            <p className="text-xs text-neutral-300 mt-1">
              Static sites from ₹999, business sites from ₹2,999 &amp; custom CRM from ₹9,999.
              Hosting &amp; domain separate.
            </p>
          </div>
          <Link
            href="/contact"
            className="clay-lime clay-press rounded-2xl px-6 py-3 text-xs font-extrabold text-center shrink-0"
          >
            Start Project →
          </Link>
        </div>

        {relatedPosts.length > 0 && (
          <div className="pt-6 space-y-4">
            <h2 className="text-xl font-extrabold text-brand-ink">More Guides</h2>
            <div className="grid gap-4 sm:grid-cols-3">
              {relatedPosts.map((rp) => (
                <Link
                  key={rp.slug}
                  href={`/guides/${rp.slug}`}
                  className="clay-card-sm clay-press rounded-[24px] p-5"
                >
                  <div className="text-[11px] font-mono text-brand-olive font-bold uppercase">
                    {rp.category}
                  </div>
                  <div className="mt-1 text-sm font-bold text-brand-ink line-clamp-2">
                    {rp.title}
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
