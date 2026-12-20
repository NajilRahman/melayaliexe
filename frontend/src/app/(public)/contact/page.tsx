import type { Metadata } from 'next';
import { MessageCircle, Instagram, Mail, Clock } from 'lucide-react';
import { fetchServerJson } from '@/lib/api';
import { SiteSettingsItem } from '@/lib/types';
import { LeadCaptureForm } from '@/components/public/LeadCaptureForm';

export const dynamic = 'force-dynamic';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://malayaliexe.in';

export const metadata: Metadata = {
  title: 'Start a Project | Contact Malayali.exe',
  description:
    'Book a ₹999 static/starter website, ₹2,999 business website, ₹4,999 e-commerce store, or ₹9,999 custom CRM software with Malayali.exe. Hosting & domain separate.',
  alternates: { canonical: `${SITE_URL}/contact` },
};

export default async function ContactPage() {
  const data = await fetchServerJson<{ settings: SiteSettingsItem | null }>('/public/home');
  const settings = data?.settings;
  const wa = settings?.whatsappNumber || '919999999999';

  return (
    <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-12 items-start">
        <div className="lg:col-span-5 space-y-6">
          <div className="clay-pill inline-block rounded-full px-3.5 py-1 text-xs font-mono uppercase tracking-wider font-bold text-brand-olive">
            START A PROJECT
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-brand-ink">
            Talk directly with the builder.
          </h1>
          <p className="text-brand-slate text-sm leading-relaxed">
            Static sites from ₹999, business sites from ₹2,999, e-commerce from ₹4,999, and custom
            CRM software from ₹9,999. Hosting &amp; domain separate.
          </p>

          <div className="space-y-3.5 pt-2">
            <a
              href={`https://wa.me/${wa}`}
              target="_blank"
              rel="noopener noreferrer"
              className="clay-card-sm clay-press flex items-center gap-3.5 rounded-[24px] p-4"
            >
              <div className="clay-obsidian h-11 w-11 rounded-2xl text-brand-lime flex items-center justify-center shrink-0">
                <MessageCircle className="h-5 w-5" />
              </div>
              <div>
                <div className="text-sm font-extrabold text-brand-ink">WhatsApp Direct</div>
                <div className="text-xs text-brand-slate">Fastest response in IST</div>
              </div>
            </a>

            <a
              href={settings?.instagramUrl || 'https://www.instagram.com/malayali.exe/'}
              target="_blank"
              rel="noopener noreferrer"
              className="clay-card-sm clay-press flex items-center gap-3.5 rounded-[24px] p-4"
            >
              <div className="clay-tint h-11 w-11 rounded-2xl text-brand-olive flex items-center justify-center shrink-0">
                <Instagram className="h-5 w-5" />
              </div>
              <div>
                <div className="text-sm font-extrabold text-brand-ink">@malayali.exe</div>
                <div className="text-xs text-brand-slate">DM us anytime on Instagram</div>
              </div>
            </a>

            <div className="clay-card-sm flex items-center gap-3.5 rounded-[24px] p-4">
              <div className="clay-pill h-11 w-11 rounded-2xl text-brand-ink flex items-center justify-center shrink-0">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <div className="text-sm font-extrabold text-brand-ink">
                  {settings?.email || 'hello@malayaliexe.in'}
                </div>
                <div className="text-xs text-brand-slate flex items-center gap-1">
                  <Clock className="h-3 w-3" /> {settings?.slotsAvailableText || 'Express slots open'}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 clay-card rounded-[34px] p-6 sm:p-8">
          <h2 className="text-xl font-extrabold text-brand-ink mb-5">Project Enquiry Form</h2>
          <LeadCaptureForm whatsappNumber={wa} />
        </div>
      </div>
    </section>
  );
}
