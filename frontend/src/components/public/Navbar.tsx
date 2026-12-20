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
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#131613]/95 backdrop-blur-md text-white shadow-[0_10px_28px_-12px_rgba(0,0,0,0.45)]">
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
          className="hidden md:flex items-center gap-2 rounded-full bg-[#1C201B] p-1.5 border border-white/10 shadow-[inset_0_2px_6px_rgba(0,0,0,0.45)]"
        >
          {navItems.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all focus-visible:outline-2 focus-visible:outline-brand-lime ${
                  active
                    ? 'clay-lime text-brand-void font-bold'
                    : 'text-neutral-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a
            href={instagramUrl || 'https://www.instagram.com/malayali.exe/'}
            target="_blank"
            rel="noopener noreferrer"
            className="clay-pill-dark clay-press inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-xs font-mono text-neutral-200 hover:text-brand-lime"
          >
            @malayali.exe
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <Link
            href="/contact"
            className="clay-lime clay-press inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-xs font-extrabold"
          >
            Start Build
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="md:hidden clay-pill-dark clay-press rounded-2xl p-2.5 text-neutral-200 focus-visible:outline-2 focus-visible:outline-brand-lime"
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
              className="block rounded-2xl px-3.5 py-2 text-sm font-semibold text-neutral-200 hover:bg-white/5 hover:text-brand-lime"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/#estimator"
            onClick={() => setOpen(false)}
            className="block rounded-2xl px-3.5 py-2 text-sm font-semibold text-neutral-300 hover:bg-white/5 hover:text-brand-lime"
          >
            Estimator
          </Link>
          <div className="pt-2">
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="clay-lime clay-press block w-full text-center rounded-full px-4 py-3 text-sm font-extrabold"
            >
              Start a Build (From ₹999)
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
