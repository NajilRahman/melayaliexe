'use client';

import React, { useEffect, useState } from 'react';
import { Save, KeyRound, Loader2, Plus, Trash2 } from 'lucide-react';
import { clientApi } from '@/lib/api';
import { AdminShell } from '@/components/admin/AdminShell';
import { ImageUploadInput } from '@/components/admin/ImageUploadInput';
import { SiteSettingsItem } from '@/lib/types';

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<SiteSettingsItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');

  const [passwords, setPasswords] = useState({ currentPassword: '', newPassword: '' });
  const [pwMsg, setPwMsg] = useState('');

  useEffect(() => {
    clientApi<{ settings: SiteSettingsItem }>('/admin/cms/settings')
      .then((res) => setSettings(res.settings))
      .finally(() => setLoading(false));
  }, []);

  async function handleSaveSettings(e: React.FormEvent) {
    e.preventDefault();
    if (!settings) return;
    setSaving(true);
    setMsg('');
    try {
      await clientApi('/admin/cms/settings', {
        method: 'PUT',
        body: JSON.stringify(settings),
      });
      setMsg('Brand settings, Hero Laptop showcases & testimonials saved and refreshed live!');
    } catch (err) {
      setMsg(err instanceof Error ? err.message : 'Save failed');
    } finally {
      setSaving(false);
    }
  }

  async function handlePasswordChange(e: React.FormEvent) {
    e.preventDefault();
    setPwMsg('');
    try {
      const res = await clientApi<{ message: string }>('/admin/auth/change-password', {
        method: 'POST',
        body: JSON.stringify(passwords),
      });
      setPwMsg(res.message);
      setPasswords({ currentPassword: '', newPassword: '' });
    } catch (err) {
      setPwMsg(err instanceof Error ? err.message : 'Failed to update password');
    }
  }

  return (
    <AdminShell
      title="Brand, Hero Laptop & Security"
      subtitle="Manage Malayali.exe global contact info, Hero laptop concepts, testimonials & password"
    >
      {loading || !settings ? (
        <div className="flex items-center gap-2 text-sm text-brand-slate py-10">
          <Loader2 className="h-4 w-4 animate-spin" /> Loading settings...
        </div>
      ) : (
        <div className="grid gap-8 lg:grid-cols-12 items-start">
          <form
            onSubmit={handleSaveSettings}
            className="lg:col-span-8 space-y-6 text-xs"
          >
            {msg && (
              <div className="rounded-xl bg-brand-tint/60 border border-brand-olive/30 px-4 py-2.5 font-semibold text-brand-ink">
                {msg}
              </div>
            )}

            <div className="clay-card rounded-[28px] p-6 space-y-4">
              <h2 className="text-base font-bold border-b border-brand-border pb-2">
                Global Brand &amp; Contact Profile
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block font-semibold text-brand-slate mb-1">Brand Name</label>
                  <input
                    type="text"
                    value={settings.brandName}
                    onChange={(e) => setSettings({ ...settings, brandName: e.target.value })}
                    className="w-full rounded-xl border border-brand-border px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-brand-slate mb-1">
                    WhatsApp Number (with 91, no +)
                  </label>
                  <input
                    type="text"
                    value={settings.whatsappNumber}
                    onChange={(e) => setSettings({ ...settings, whatsappNumber: e.target.value })}
                    className="w-full rounded-xl border border-brand-border px-3 py-2 font-mono"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-brand-slate mb-1">
                    Primary Kerala City
                  </label>
                  <input
                    type="text"
                    value={settings.primaryCity}
                    onChange={(e) => setSettings({ ...settings, primaryCity: e.target.value })}
                    className="w-full rounded-xl border border-brand-border px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-brand-slate mb-1">Instagram URL</label>
                  <input
                    type="url"
                    value={settings.instagramUrl}
                    onChange={(e) => setSettings({ ...settings, instagramUrl: e.target.value })}
                    className="w-full rounded-xl border border-brand-border px-3 py-2"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block font-semibold text-brand-slate mb-1">
                    Availability Banner Text
                  </label>
                  <input
                    type="text"
                    value={settings.slotsAvailableText}
                    onChange={(e) =>
                      setSettings({ ...settings, slotsAvailableText: e.target.value })
                    }
                    className="w-full rounded-xl border border-brand-border px-3 py-2"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block font-semibold text-brand-slate mb-1">
                    /llms.txt Studio Summary
                  </label>
                  <textarea
                    rows={3}
                    value={settings.llmsCustomNotes}
                    onChange={(e) => setSettings({ ...settings, llmsCustomNotes: e.target.value })}
                    className="w-full rounded-xl border border-brand-border px-3 py-2"
                  />
                </div>
              </div>
            </div>

            {/* Hero Copy Switcher */}
            <div className="clay-card rounded-[28px] p-6 space-y-4">
              <h2 className="text-base font-bold border-b border-brand-border pb-2">
                Hero Language Switcher Copy (EN • Manglish • Malayalam)
              </h2>
              {(['en', 'manglish', 'ml'] as const).map((lang) => (
                <div
                  key={lang}
                  className="rounded-2xl border border-brand-border bg-brand-canvas p-4 space-y-2.5"
                >
                  <div className="font-mono font-bold uppercase text-brand-olive">{lang} Mode</div>
                  <input
                    type="text"
                    value={settings.heroCopy[lang].headline}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        heroCopy: {
                          ...settings.heroCopy,
                          [lang]: { ...settings.heroCopy[lang], headline: e.target.value },
                        },
                      })
                    }
                    className="w-full rounded-xl border border-brand-border bg-white px-3 py-2 font-semibold"
                  />
                  <textarea
                    rows={2}
                    value={settings.heroCopy[lang].subheadline}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        heroCopy: {
                          ...settings.heroCopy,
                          [lang]: { ...settings.heroCopy[lang], subheadline: e.target.value },
                        },
                      })
                    }
                    className="w-full rounded-xl border border-brand-border bg-white px-3 py-2"
                  />
                </div>
              ))}
            </div>

            {/* Hero Laptop Showcases CRUD */}
            <div className="clay-card rounded-[28px] p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-brand-border pb-2">
                <h2 className="text-base font-bold">Hero Interactive Laptop Showcases</h2>
                <button
                  type="button"
                  onClick={() =>
                    setSettings({
                      ...settings,
                      heroShowcases: [
                        ...(settings.heroShowcases || []),
                        {
                          id: `tab_${Date.now()}`,
                          tabLabel: 'New • Kerala',
                          brandName: 'Brand Name',
                          domain: 'brand.in',
                          navItems: ['Home', 'Services', 'Contact'],
                          location: 'Kochi, Kerala',
                          headline: 'Showcase headline',
                          sub: 'Short subtitle inside laptop preview.',
                          cta: 'View Project',
                          image: '/images/concept-cafe.jpg',
                          slug: 'kochi-bean-co-cafe-concept',
                          tier: 'Starter.exe • ₹999',
                          chips: ['Fast 4G Load', 'Local SEO'],
                        },
                      ],
                    })
                  }
                  className="inline-flex items-center gap-1 rounded-full bg-brand-tint px-3 py-1 font-bold text-brand-olive"
                >
                  <Plus className="h-3.5 w-3.5" /> Add Laptop Tab
                </button>
              </div>
              {(settings.heroShowcases || []).map((tab, idx) => (
                <div
                  key={tab.id + idx}
                  className="rounded-2xl border border-brand-border bg-brand-canvas p-4 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono font-bold text-brand-olive">{tab.tabLabel}</span>
                    <button
                      type="button"
                      onClick={() =>
                        setSettings({
                          ...settings,
                          heroShowcases: (settings.heroShowcases || []).filter((_, i) => i !== idx),
                        })
                      }
                      className="text-red-500"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="grid gap-2.5 sm:grid-cols-3">
                    <input
                      type="text"
                      placeholder="Tab Label"
                      value={tab.tabLabel}
                      onChange={(e) => {
                        const next = [...(settings.heroShowcases || [])];
                        next[idx] = { ...tab, tabLabel: e.target.value };
                        setSettings({ ...settings, heroShowcases: next });
                      }}
                      className="rounded-lg border border-brand-border bg-white px-2.5 py-1.5"
                    />
                    <input
                      type="text"
                      placeholder="Brand Name"
                      value={tab.brandName}
                      onChange={(e) => {
                        const next = [...(settings.heroShowcases || [])];
                        next[idx] = { ...tab, brandName: e.target.value };
                        setSettings({ ...settings, heroShowcases: next });
                      }}
                      className="rounded-lg border border-brand-border bg-white px-2.5 py-1.5"
                    />
                    <input
                      type="text"
                      placeholder="Tier Tag"
                      value={tab.tier}
                      onChange={(e) => {
                        const next = [...(settings.heroShowcases || [])];
                        next[idx] = { ...tab, tier: e.target.value };
                        setSettings({ ...settings, heroShowcases: next });
                      }}
                      className="rounded-lg border border-brand-border bg-white px-2.5 py-1.5 font-mono"
                    />
                  </div>
                  <input
                    type="text"
                    placeholder="Headline inside laptop"
                    value={tab.headline}
                    onChange={(e) => {
                      const next = [...(settings.heroShowcases || [])];
                      next[idx] = { ...tab, headline: e.target.value };
                      setSettings({ ...settings, heroShowcases: next });
                    }}
                    className="w-full rounded-lg border border-brand-border bg-white px-2.5 py-1.5 font-semibold"
                  />
                  <ImageUploadInput
                    label="Laptop Preview Image"
                    value={tab.image}
                    onChange={(url) => {
                      const next = [...(settings.heroShowcases || [])];
                      next[idx] = { ...tab, image: url };
                      setSettings({ ...settings, heroShowcases: next });
                    }}
                  />
                </div>
              ))}
            </div>

            {/* Verified Testimonials CRUD */}
            <div className="clay-card rounded-[28px] p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-brand-border pb-2">
                <div>
                  <h2 className="text-base font-bold">Verified Client Testimonials</h2>
                  <p className="text-[11px] text-brand-slate">
                    Leave empty until real verified client reviews arrive.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setSettings({
                      ...settings,
                      testimonials: [
                        ...(settings.testimonials || []),
                        {
                          name: '',
                          business: '',
                          district: 'Kochi',
                          quote: '',
                          rating: 5,
                        },
                      ],
                    })
                  }
                  className="inline-flex items-center gap-1 rounded-full bg-brand-tint px-3 py-1 font-bold text-brand-olive"
                >
                  <Plus className="h-3.5 w-3.5" /> Add Review
                </button>
              </div>
              {(settings.testimonials || []).map((t, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-brand-border bg-brand-canvas p-4 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="grid grid-cols-3 gap-2 flex-1">
                      <input
                        type="text"
                        placeholder="Client Name"
                        value={t.name}
                        onChange={(e) => {
                          const next = [...settings.testimonials];
                          next[idx] = { ...t, name: e.target.value };
                          setSettings({ ...settings, testimonials: next });
                        }}
                        className="rounded-lg border border-brand-border bg-white px-2.5 py-1.5"
                      />
                      <input
                        type="text"
                        placeholder="Business"
                        value={t.business}
                        onChange={(e) => {
                          const next = [...settings.testimonials];
                          next[idx] = { ...t, business: e.target.value };
                          setSettings({ ...settings, testimonials: next });
                        }}
                        className="rounded-lg border border-brand-border bg-white px-2.5 py-1.5"
                      />
                      <input
                        type="text"
                        placeholder="District"
                        value={t.district}
                        onChange={(e) => {
                          const next = [...settings.testimonials];
                          next[idx] = { ...t, district: e.target.value };
                          setSettings({ ...settings, testimonials: next });
                        }}
                        className="rounded-lg border border-brand-border bg-white px-2.5 py-1.5"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setSettings({
                          ...settings,
                          testimonials: settings.testimonials.filter((_, i) => i !== idx),
                        })
                      }
                      className="text-red-500 p-1"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <textarea
                    rows={2}
                    placeholder="Verified client quote"
                    value={t.quote}
                    onChange={(e) => {
                      const next = [...settings.testimonials];
                      next[idx] = { ...t, quote: e.target.value };
                      setSettings({ ...settings, testimonials: next });
                    }}
                    className="w-full rounded-lg border border-brand-border bg-white px-2.5 py-1.5"
                  />
                </div>
              ))}
            </div>

            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-full bg-brand-void px-7 py-3.5 font-bold text-brand-lime"
            >
              <Save className="h-4 w-4" />
              {saving ? 'Saving...' : 'Save All Brand & Hero Settings'}
            </button>
          </form>

          <form
            onSubmit={handlePasswordChange}
            className="lg:col-span-4 clay-card rounded-[28px] p-6 space-y-4 text-xs"
          >
            <div className="flex items-center gap-2 border-b border-brand-border pb-2">
              <KeyRound className="h-4 w-4 text-brand-olive" />
              <h2 className="text-sm font-bold">Change Admin Password</h2>
            </div>
            <input
              type="password"
              required
              placeholder="Current Password"
              value={passwords.currentPassword}
              onChange={(e) => setPasswords({ ...passwords, currentPassword: e.target.value })}
              className="w-full rounded-xl border border-brand-border px-3 py-2"
            />
            <input
              type="password"
              required
              minLength={8}
              placeholder="New Password (8+ chars)"
              value={passwords.newPassword}
              onChange={(e) => setPasswords({ ...passwords, newPassword: e.target.value })}
              className="w-full rounded-xl border border-brand-border px-3 py-2"
            />
            {pwMsg && <p className="text-brand-olive font-semibold">{pwMsg}</p>}
            <button
              type="submit"
              className="w-full rounded-full border border-brand-olive bg-brand-tint/50 py-2.5 font-bold text-brand-olive hover:bg-brand-void hover:text-brand-lime transition-colors"
            >
              Update Password
            </button>
          </form>
        </div>
      )}
    </AdminShell>
  );
}
