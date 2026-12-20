'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Lock, Loader2, ArrowLeft } from 'lucide-react';
import { clientApi } from '@/lib/api';
import { BrandLogo } from '@/components/public/BrandLogo';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('admin@malayaliexe.in');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await clientApi<{ success: boolean; token: string }>('/admin/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });
      if (res.token) {
        localStorage.setItem('malayali_admin_jwt', res.token);
      }
      router.replace('/admin');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#121512] text-white flex flex-col justify-center items-center px-4">
      <div className="w-full max-w-md space-y-6">
        <div className="flex items-center justify-between">
          <BrandLogo theme="dark" showSubtitle />
          <Link
            href="/"
            className="clay-pill-dark clay-press inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-xs font-mono text-neutral-300 hover:text-brand-lime"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Public Site
          </Link>
        </div>

        <div className="clay-obsidian rounded-[34px] p-7 sm:p-8 space-y-5">
          <div>
            <div className="clay-pill-dark inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-mono text-brand-lime font-bold">
              <Lock className="h-3.5 w-3.5" /> ADMIN.EXE ACCESS
            </div>
            <h1 className="mt-3 text-2xl font-extrabold">Sign in to CMS &amp; Meta CRM</h1>
            <p className="text-xs text-neutral-400 mt-1">
              Manage Kerala SEO pages, service packages, and real-time Meta Instant Form leads.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-mono text-neutral-400 mb-1.5">Admin Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-2xl border border-white/15 bg-black/35 px-4 py-3 text-sm text-white focus:border-brand-lime focus:outline-none shadow-inner"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-neutral-400 mb-1.5">Password</label>
              <input
                type="password"
                required
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-2xl border border-white/15 bg-black/35 px-4 py-3 text-sm text-white focus:border-brand-lime focus:outline-none shadow-inner"
              />
            </div>

            {error && (
              <p className="rounded-2xl bg-red-500/15 border border-red-500/30 px-3.5 py-2.5 text-xs text-red-300">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="clay-lime clay-press w-full inline-flex items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-extrabold disabled:opacity-60"
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
              {loading ? 'Signing in...' : 'Launch Admin Panel'}
            </button>
          </form>

          <div className="clay-pill-dark rounded-2xl p-3.5 text-[11px] font-mono text-neutral-400">
            Default local seed: <span className="text-neutral-200">admin@malayaliexe.in</span> /{' '}
            <span className="text-brand-lime">Malayali@2026!</span>
          </div>
        </div>
      </div>
    </div>
  );
}
