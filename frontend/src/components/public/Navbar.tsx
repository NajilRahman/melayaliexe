'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

export function Navbar({ instagramUrl }: { instagramUrl?: string }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const navItems = [
    { label: 'Work', href: '/work' },
    { label: 'Services', href: '/services' },
    { label: 'Studio', href: '/studio' },
    { label: 'Process', href: '/process' },
    { label: 'Guides', href: '/guides' },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#141714]/95 backdrop-blur-md text-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          aria-label="Malayali.exe Home"
          className="focus-visible:outline-2 focus-visible:outline-brand-lime"
        >
          <BrandLogo theme="dark" showSubtitle />
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-1 rounded-2xl bg-white/[0.06] p-1 border border-white/10"
        >
          {navItems.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-xl px-4 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-brand-lime ${
                  active
                    ? 'bg-brand-lime text-brand-void font-bold'
                    : 'text-neutral-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-2.5 lg:gap-3 shrink-0">
          <a
            href={instagramUrl || 'https://www.instagram.com/malayali.exe/'}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 whitespace-nowrap text-xs font-mono text-neutral-300 hover:text-brand-lime transition-colors px-2 py-1"
          >
            @malayali.exe
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
          </a>
          <Link
            href="/contact"
            className="clay-lime clay-press inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-2xl px-4 py-2 text-xs font-extrabold"
          >
            Start Build
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="md:hidden clay-btn-secondary-dark clay-press rounded-2xl p-2.5 text-neutral-200 focus-visible:outline-2 focus-visible:outline-brand-lime"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-white/10 bg-[#151815] px-4 py-4 space-y-2">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block rounded-xl px-3.5 py-2 text-sm font-semibold text-neutral-200 hover:bg-white/5 hover:text-brand-lime"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/#estimator"
            onClick={() => setOpen(false)}
            className="block rounded-xl px-3.5 py-2 text-sm font-semibold text-neutral-300 hover:bg-white/5 hover:text-brand-lime"
          >
            Estimator
          </Link>
          <div className="pt-2">
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="clay-lime clay-press block w-full text-center rounded-2xl px-4 py-3 text-sm font-extrabold"
            >
              Start a Build (From ₹999)
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
