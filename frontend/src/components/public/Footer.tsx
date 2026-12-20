import React from 'react';
import Link from 'next/link';
import { BrandLogo } from './BrandLogo';
import { LocationItem, ServiceItem, SiteSettingsItem } from '@/lib/types';

export function Footer({
  settings,
  locations = [],
}: {
  settings?: SiteSettingsItem | null;
  services?: ServiceItem[];
  locations?: LocationItem[];
}) {
  return (
    <footer className="bg-[#121412] text-neutral-300 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="space-y-4">
            <BrandLogo theme="dark" showSubtitle />
            <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
              {settings?.malayalamBrandName || 'മലയാളി.exe'} — Websites &amp; custom software built in
              Kerala for businesses that refuse to blend in.
            </p>
            <div className="flex flex-wrap gap-2 text-xs font-mono">
              <a
                href={settings?.instagramUrl || 'https://www.instagram.com/malayali.exe/'}
                target="_blank"
                rel="noopener noreferrer"
                className="clay-pill-dark clay-press rounded-full px-3 py-1 text-brand-lime"
              >
                @malayali.exe
              </a>
              <Link
                href="/llms.txt"
                className="clay-pill-dark clay-press rounded-full px-3 py-1 text-neutral-300 hover:text-white"
              >
                /llms.txt
              </Link>
              <Link
                href="/sitemap.xml"
                className="clay-pill-dark clay-press rounded-full px-3 py-1 text-neutral-300 hover:text-white"
              >
                sitemap
              </Link>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-mono uppercase tracking-widest text-white mb-4">
              Studio &amp; Services
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <Link href="/work" className="hover:text-brand-lime transition-colors">
                  Selected Work
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-brand-lime transition-colors">
                  All Services
                </Link>
              </li>
              <li>
                <Link
                  href="/services/website-development"
                  className="hover:text-brand-lime transition-colors"
                >
                  Websites (₹999+)
                </Link>
              </li>
              <li>
                <Link href="/services/ecommerce" className="hover:text-brand-lime transition-colors">
                  E-commerce (₹4,999+)
                </Link>
              </li>
              <li>
                <Link
                  href="/services/custom-software"
                  className="hover:text-brand-lime transition-colors"
                >
                  Software &amp; CRM (₹9,999+)
                </Link>
              </li>
              <li>
                <Link href="/studio" className="hover:text-brand-lime transition-colors">
                  About Studio
                </Link>
              </li>
              <li>
                <Link href="/process" className="hover:text-brand-lime transition-colors">
                  6-Step Process
                </Link>
              </li>
              <li>
                <Link href="/guides" className="hover:text-brand-lime transition-colors">
                  Guides
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-xs font-mono uppercase tracking-widest text-white mb-4">
              Kerala Coverage (14 Districts)
            </h3>
            <div className="flex flex-wrap gap-2">
              {locations.map((loc) => (
                <Link
                  key={loc.slug}
                  href={`/kerala/${loc.slug}`}
                  className="clay-pill-dark clay-press rounded-full px-3.5 py-1.5 text-xs text-neutral-300 hover:text-brand-lime"
                >
                  {loc.city}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <p>
            © {new Date().getFullYear()} {settings?.brandName || 'Malayali.exe'} • Kerala Digital
            Engineering Studio
          </p>
          <div className="flex items-center gap-4">
            <Link href="/contact" className="hover:text-white">
              Start a Project
            </Link>
            <Link href="/admin" className="hover:text-brand-lime font-mono">
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
