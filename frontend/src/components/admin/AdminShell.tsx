'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  Users,
  Share2,
  LayoutGrid,
  Settings,
  LogOut,
  ExternalLink,
  Menu,
  X,
} from 'lucide-react';
import { clientApi } from '@/lib/api';
import { BrandLogo } from '@/components/public/BrandLogo';
import { LogoSpinner } from '@/components/ui/LogoSpinner';

interface AdminUserInfo {
  userId: string;
  email: string;
  name: string;
  role: string;
}

const NAV_LINKS = [
  { href: '/admin', label: 'Overview', icon: LayoutDashboard },
  { href: '/admin/leads', label: 'Leads CRM', icon: Users },
  { href: '/admin/integrations/meta', label: 'Meta Lead Ads', icon: Share2 },
  { href: '/admin/cms', label: 'CMS & SEO Matrix', icon: LayoutGrid },
  { href: '/admin/settings', label: 'Brand & Security', icon: Settings },
];

export function AdminShell({
  title,
  subtitle,
  actions,
  children,
}: {
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<AdminUserInfo | null>(null);
  const [checking, setChecking] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let active = true;
    clientApi<{ success: boolean; user: AdminUserInfo }>('/admin/auth/me')
      .then((res) => {
        if (active) {
          setUser(res.user);
          setChecking(false);
        }
      })
      .catch(() => {
        if (active) {
          localStorage.removeItem('malayali_admin_jwt');
          router.replace('/admin/login');
        }
      });
    return () => {
      active = false;
    };
  }, [router]);

  async function handleLogout() {
    try {
      await clientApi('/admin/auth/logout', { method: 'POST' });
    } catch {
      // ignore
    }
    localStorage.removeItem('malayali_admin_jwt');
    router.replace('/admin/login');
  }

  if (checking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F5F7F1] px-4">
        <div className="clay-card rounded-[28px] px-7 py-6 flex flex-col items-center gap-3 text-center">
          <LogoSpinner size="lg" tone="light" />
          <span className="text-xs font-mono text-brand-slate">
            Authenticating Malayali.exe Admin...
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-[#F5F7F1] text-brand-ink">
      {/* Desktop Clay Obsidian Sidebar */}
      <aside className="hidden lg:flex w-64 shrink-0 flex-col justify-between clay-obsidian rounded-none text-white border-r border-white/10 p-5">
        <div className="space-y-8">
          <div className="flex items-center justify-between">
            <Link href="/admin">
              <BrandLogo theme="dark" />
            </Link>
            <span className="text-[10px] font-mono text-brand-lime font-bold">ADMIN</span>
          </div>

          <nav className="space-y-2">
            {NAV_LINKS.map((item) => {
              const Icon = item.icon;
              const active =
                item.href === '/admin'
                  ? pathname === '/admin'
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`clay-press flex items-center gap-3 rounded-2xl px-4 py-2.5 text-sm font-semibold ${
                    active
                      ? 'clay-lime font-extrabold'
                      : 'text-neutral-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="space-y-3 border-t border-white/10 pt-4">
          <div className="px-2">
            <div className="text-xs font-semibold text-white truncate">{user?.name}</div>
            <div className="text-[11px] text-neutral-400 truncate">{user?.email}</div>
          </div>
          <Link
            href="/"
            target="_blank"
            className="clay-btn-secondary-dark clay-press flex items-center justify-between rounded-2xl px-3.5 py-2.5 text-xs text-neutral-200 hover:text-brand-lime"
          >
            <span>View Live Site</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-2 rounded-2xl px-3.5 py-2 text-xs text-neutral-400 hover:bg-white/5 hover:text-red-400"
          >
            <LogOut className="h-3.5 w-3.5" /> Sign Out
          </button>
        </div>
      </aside>

      {/* Mobile Header + Drawer */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 border-b border-brand-border/60 bg-white/90 backdrop-blur px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden clay-btn-secondary rounded-xl p-2"
                aria-label="Toggle admin menu"
              >
                {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
              <div>
                <h1 className="text-lg sm:text-xl font-extrabold tracking-tight text-brand-ink">
                  {title}
                </h1>
                {subtitle && <p className="text-xs text-brand-slate">{subtitle}</p>}
              </div>
            </div>
            {actions && <div className="flex items-center gap-2.5 flex-wrap">{actions}</div>}
          </div>

          {mobileOpen && (
            <nav className="lg:hidden mt-3 pt-3 border-t border-brand-border/60 grid grid-cols-2 gap-2">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-2xl px-3.5 py-2.5 text-xs font-bold ${
                    pathname === item.href
                      ? 'clay-obsidian text-brand-lime'
                      : 'clay-card-sm text-brand-ink'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-2xl bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-700 text-left"
              >
                Sign Out
              </button>
            </nav>
          )}
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">{children}</main>
      </div>
    </div>
  );
}
