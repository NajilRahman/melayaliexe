import React from 'react';
import { fetchServerJson } from '@/lib/api';
import { LocationItem, ServiceItem, SiteSettingsItem } from '@/lib/types';
import { Navbar } from '@/components/public/Navbar';
import { Footer } from '@/components/public/Footer';
import { WhatsAppFloat } from '@/components/public/WhatsAppFloat';
import { SplashScreen } from '@/components/public/SplashScreen';
import { SmoothScrollProvider } from '@/components/motion/SmoothScrollProvider';

export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  const data = await fetchServerJson<{
    settings: SiteSettingsItem | null;
    services: ServiceItem[];
    locations: LocationItem[];
  }>('/public/home');

  return (
    <SmoothScrollProvider>
      <SplashScreen />
      <div className="min-h-screen flex flex-col bg-brand-canvas text-brand-ink">
        <Navbar instagramUrl={data?.settings?.instagramUrl} />
        <main className="flex-1">{children}</main>
        <Footer
          settings={data?.settings}
          services={data?.services}
          locations={data?.locations}
        />
        <WhatsAppFloat whatsappNumber={data?.settings?.whatsappNumber} />
      </div>
    </SmoothScrollProvider>
  );
}
