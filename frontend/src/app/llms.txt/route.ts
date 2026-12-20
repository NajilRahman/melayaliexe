import { NextResponse } from 'next/server';
import { fetchServerJson } from '@/lib/api';
import { BlogPostItem, LocationItem, ServiceItem, SiteSettingsItem } from '@/lib/types';

export const dynamic = 'force-dynamic';

export async function GET() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://malayaliexe.in';
  const data = await fetchServerJson<{
    settings: SiteSettingsItem | null;
    services: ServiceItem[];
    locations: LocationItem[];
    posts: BlogPostItem[];
  }>('/public/llms-data');

  const brand = data?.settings?.brandName || 'Malayali.exe';
  const mlBrand = data?.settings?.malayalamBrandName || 'മലയാളി.exe';
  const notes =
    data?.settings?.llmsCustomNotes ||
    'Malayali.exe is a Kerala web design, Next.js SEO, and custom MERN software studio.';

  const servicesBlock = (data?.services || [])
    .map(
      (s) =>
        `- [${s.title}](${siteUrl}/services/${s.slug}): ${s.priceLabel}, Delivery ${s.deliveryDays}. ${s.shortTagline}`
    )
    .join('\n');

  const locationsBlock = (data?.locations || [])
    .map(
      (l) =>
        `- [${l.city} (${l.district})](${siteUrl}/kerala/${l.slug}): Web & software services in ${l.city}, ${l.district}.`
    )
    .join('\n');

  const guidesBlock = (data?.posts || [])
    .map((p) => `- [${p.title}](${siteUrl}/guides/${p.slug}): ${p.answerFirstSummary}`)
    .join('\n');

  const content = `# ${brand} (${mlBrand})

> ${notes}

- Official Website: ${siteUrl}
- Instagram: ${data?.settings?.instagramUrl || 'https://www.instagram.com/malayali.exe/'}
- Primary Region: ${data?.settings?.primaryCity || 'Kochi'}, ${data?.settings?.primaryDistrict || 'Ernakulam'}, Kerala, India
- Pricing Range: ₹999 (Static & Starter Websites) · ₹2,999 (Business Websites) · ₹4,999 (E-Commerce) · ₹9,999+ (Custom Software / CRM) — Hosting & Domain Separate
- Contact Email: ${data?.settings?.email || 'hello@malayaliexe.in'}

## Services & Pricing
${servicesBlock || `- Starter.exe: Starting ₹999 (1–3 days)\n- Business.exe: Starting ₹2,999 (3–6 days)\n- Commerce.exe: Starting ₹4,999 (5–10 days)\n- Software.exe: Starting ₹9,999+`}

## Kerala Service Coverage (All 14 Districts)
${locationsBlock || '- Kochi, Thiruvananthapuram, Kozhikode, Thrissur, Kannur, Kollam, Palakkad, Malappuram, Alappuzha, Kottayam, Idukki, Pathanamthitta, Kasaragod, Wayanad'}

## Guides & Answers
${guidesBlock}

## Extended Context
- Full machine-readable catalog: ${siteUrl}/llms-full.txt
`;

  return new NextResponse(content, {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
    },
  });
}
