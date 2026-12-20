'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ProjectCategory, ProjectItem } from '@/lib/types';
import { ProjectHardwareStage } from './DeviceMockups';

gsap.registerPlugin(ScrollTrigger);

const CATEGORIES: Array<'All' | ProjectCategory> = [
  'All',
  'Websites',
  'E-commerce',
  'Software',
  'UI/UX',
];

export function WorkExplorer({ projects }: { projects: ProjectItem[] }) {
  const [activeCategory, setActiveCategory] = useState<'All' | ProjectCategory>('All');
  const reduced = useReducedMotion();
  const gridRef = useRef<HTMLDivElement | null>(null);

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [projects, activeCategory]);

  // Subtle depth differential scrub across staggered asymmetric showcase grid
  useEffect(() => {
    if (reduced || !gridRef.current) return;
    const cards = gridRef.current.querySelectorAll<HTMLElement>('[data-parallax-card]');
    if (!cards.length) return;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 768px)', () => {
      cards.forEach((card, idx) => {
        const isEven = idx % 2 === 0;
        gsap.fromTo(
          card,
          { y: isEven ? 16 : -14 },
          {
            y: isEven ? -16 : 14,
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.7,
            },
          }
        );
      });
    });

    return () => mm.revert();
  }, [filtered, reduced]);

  return (
    <div className="space-y-10">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-brand-border/60 pb-5">
        <div
          className="inline-flex flex-wrap items-center gap-1 rounded-2xl bg-[#E9EDE3] p-1 border border-brand-border/70"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {CATEGORIES.map((cat) => {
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
        <div className="text-xs font-mono text-brand-slate font-semibold">
          {filtered.length} {filtered.length === 1 ? 'project' : 'projects'}
        </div>
      </div>

      <AnimatePresence mode="popLayout">
        <div ref={gridRef} className="grid gap-7 lg:gap-8 md:grid-cols-12 perspective-stage">
          {filtered.map((project, index) => {
            const isWide = index % 3 === 0;
            const shortTitle = project.title.split('—')[0]?.trim() || project.title;
            return (
              <motion.article
                key={project.slug}
                data-parallax-card="true"
                layout={!reduced}
                initial={
                  reduced
                    ? false
                    : { opacity: 0, y: 28, x: isWide ? -20 : 20, rotateX: 8, scale: 0.96 }
                }
                whileInView={{ opacity: 1, y: 0, x: 0, rotateX: 0, scale: 1 }}
                viewport={{ once: true, margin: '-40px' }}
                exit={reduced ? undefined : { opacity: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className={`${
                  isWide ? 'md:col-span-7' : 'md:col-span-5'
                } min-w-0 group clay-card clay-press rounded-[28px] overflow-hidden flex flex-col justify-between p-3`}
              >
                {/* Open Clay Gallery Stage */}
                <Link
                  href={`/work/${project.slug}`}
                  className="block clay-stage rounded-[20px] p-5 sm:p-7"
                >
                  <div className="flex items-center justify-between gap-2 mb-5 text-[11px] font-mono">
                    <span className="font-bold text-brand-olive uppercase">
                      {project.projectKind === 'concept' ? 'Concept' : 'Client Build'}
                    </span>
                    <span className="text-brand-slate font-semibold">{project.category}</span>
                  </div>

                  <div className="flex items-center justify-center min-h-[220px] sm:min-h-[260px]">
                    <ProjectHardwareStage
                      category={project.category}
                      props={{
                        brandName: shortTitle,
                        tag: `${project.district} • ${project.industry}`,
                        headline: project.title.split('—')[1]?.trim() || shortTitle,
                        ctaLabel: 'Explore',
                        image: project.heroImage || '/images/concept-cafe.jpg',
                        chips: project.techStack.slice(0, 3),
                      }}
                    />
                  </div>
                </Link>

                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-4 min-w-0">
                  <div>
                    <div className="flex items-center justify-between text-xs font-mono text-brand-slate">
                      <span>{project.district}</span>
                      <span className="text-brand-olive font-bold">{project.tierTag}</span>
                    </div>
                    <Link href={`/work/${project.slug}`}>
                      <h2 className="mt-1.5 text-lg sm:text-xl font-extrabold text-brand-ink group-hover:text-brand-olive transition-colors">
                        {project.title}
                      </h2>
                    </Link>
                    <p className="mt-1.5 text-xs sm:text-sm text-brand-slate line-clamp-2 leading-relaxed">
                      {project.summary}
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div className="text-[11px] font-mono text-brand-slate">
                      {project.techStack.slice(0, 3).join(' • ')}
                    </div>

                    <div className="pt-3 border-t border-brand-border/50 flex items-center justify-between gap-2 text-xs font-mono">
                      <span className="text-brand-ink font-semibold truncate">
                        {project.outcomeMetric}
                      </span>
                      <Link
                        href={`/work/${project.slug}`}
                        className="inline-flex items-center gap-1 font-bold text-brand-olive hover:underline shrink-0"
                      >
                        Case Study <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </AnimatePresence>

      <div className="clay-obsidian rounded-[30px] text-white p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-brand-lime font-semibold">
            Start Your Build
          </div>
          <h3 className="mt-1 text-xl sm:text-2xl font-extrabold">
            Want a similar setup tailored for your Kerala business?
          </h3>
        </div>
        <Link
          href="/contact"
          className="clay-lime clay-press inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-extrabold shrink-0"
        >
          Start a Project <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
