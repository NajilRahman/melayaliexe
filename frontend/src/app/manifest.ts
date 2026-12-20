import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Malayali.exe (മലയാളി.exe) — Websites, Software & Digital Solutions',
    short_name: 'Malayali.exe',
    description:
      'Kerala’s web & software engineering studio. Static sites from ₹999, business websites ₹2,999, e-commerce ₹4,999 & custom software ₹9,999.',
    start_url: '/',
    display: 'standalone',
    background_color: '#141714',
    theme_color: '#141714',
    icons: [
      {
        src: '/favicon.png',
        sizes: '64x64',
        type: 'image/png',
      },
      {
        src: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
      },
    ],
  };
}
