'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { Search, ArrowRight, Clock } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { BlogPostItem } from '@/lib/types';

export function GuidesExplorer({ posts }: { posts: BlogPostItem[] }) {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const reduced = useReducedMotion();

  const categories = useMemo(() => {
    const unique = Array.from(new Set(posts.map((p) => p.category)));
    return ['All', ...unique];
  }, [posts]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((p) => {
      const catMatch = activeCategory === 'All' || p.category === activeCategory;
      const textMatch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.answerFirstSummary.toLowerCase().includes(q) ||
        (p.keywords || []).some((k) => k.toLowerCase().includes(q));
      return catMatch && textMatch;
    });
  }, [posts, query, activeCategory]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-brand-border/60 pb-6">
        <div
          className="inline-flex flex-wrap gap-1 rounded-2xl bg-[#E9EDE3] p-1 border border-brand-border/70"
          role="tablist"
          aria-label="Filter guides"
        >
          {categories.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(cat)}
                className={`rounded-xl px-4 py-1.5 text-xs font-bold transition-colors ${
                  active
                    ? 'bg-[#171A16] text-brand-lime'
                    : 'text-brand-slate hover:text-brand-ink'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="h-4 w-4 text-brand-slate absolute left-4 top-3" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search guides, SEO, CRM, cost..."
            aria-label="Search guides"
            className="clay-input w-full rounded-2xl pl-10 pr-4 py-2.5 text-xs focus:ring-2 focus:ring-brand-olive focus:outline-none"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="clay-card rounded-[28px] p-10 text-center text-sm text-brand-slate">
          No guides matched &ldquo;{query}&rdquo;. Try clearing filters.
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 perspective-stage">
          {filtered.map((post, i) => (
            <motion.div
              key={post.slug}
              initial={reduced ? false : { opacity: 0, y: 26, rotateX: 8, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.06, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link
                href={`/guides/${post.slug}`}
                className="group clay-card clay-press rounded-[28px] overflow-hidden flex flex-col justify-between p-3 h-full"
              >
                <div>
                  <div className="h-44 rounded-[20px] overflow-hidden clay-stage">
                    <img
                      src={post.coverImage || '/images/studio-desk.jpg'}
                      alt={post.title}
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4 space-y-2">
                    <div className="flex items-center justify-between text-[11px] font-mono text-brand-olive font-bold uppercase">
                      <span>{post.category}</span>
                      <span className="inline-flex items-center gap-1 text-brand-slate font-normal">
                        <Clock className="h-3 w-3" /> {post.readingTimeMinutes} min
                      </span>
                    </div>
                    <h2 className="text-base sm:text-lg font-extrabold text-brand-ink group-hover:text-brand-olive leading-snug">
                      {post.title}
                    </h2>
                    <p className="text-xs text-brand-slate leading-relaxed line-clamp-2">
                      {post.answerFirstSummary}
                    </p>
                  </div>
                </div>
                <div className="px-4 pb-3 pt-3 border-t border-brand-border/50 text-xs font-bold text-brand-olive inline-flex items-center gap-1">
                  Read Guide <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
