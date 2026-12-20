import type { Metadata } from 'next';
import './globals.css';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://malayaliexe.in';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Malayali.exe (മലയാളി.exe) | Websites, Software & Digital Solutions in Kerala',
    template: '%s | Malayali.exe Kerala',
  },
  description:
    'Kerala’s web & software studio (@malayali.exe). Static websites from ₹999, business websites from ₹2,999, e-commerce from ₹4,999 & custom MERN CRM software from ₹9,999. Hosting & domain separate.',
  keywords: [
    'Malayali.exe',
    'website design Kerala',
    '99 rupees website Kerala',
    '999 website Kerala',
    'freelance web developer Kochi',
    'Next.js developer Kerala',
    'MERN stack freelance Kerala',
    'വെബ്സൈറ്റ് നിർമ്മാണം കേരളം',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: SITE_URL,
    siteName: 'Malayali.exe',
    title: 'Malayali.exe — Websites, Software & Digital Solutions in Kerala',
    description:
      'Studio engineering meets Kerala warmth. Static websites from ₹999, business sites from ₹2,999, e-commerce from ₹4,999 & custom MERN software from ₹9,999.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Malayali.exe | Kerala Websites & Software',
    description: 'Static websites from ₹999, business sites from ₹2,999 & custom software from ₹9,999.',
  },
  alternates: {
    canonical: SITE_URL,
  },
  icons: {
    icon: [
      { url: '/favicon.png', sizes: '64x64', type: 'image/png' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    shortcut: '/favicon.png',
    apple: '/apple-icon.png',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var f=location.search.indexOf('splash=1')!==-1;if(!f&&(sessionStorage.getItem('mexe_splash_v1')==='1'||window.matchMedia('(prefers-reduced-motion:reduce)').matches)){document.documentElement.dataset.splash='done';}}catch(e){}",
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Noto+Sans+Malayalam:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
        />
      </head>
      <body className="font-sans antialiased bg-brand-canvas text-brand-ink selection:bg-brand-lime selection:text-brand-void">
        {children}
      </body>
    </html>
  );
}
