import { NextResponse } from 'next/server';
import { fetchServerJson } from '@/lib/api';
import { BlogPostItem, LocationItem, ProjectItem, ServiceItem, SiteSettingsItem } from '@/lib/types';

export const dynamic = 'force-dynamic';

export async function GET() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://malayaliexe.in';
  const data = await fetchServerJson<{
    settings: SiteSettingsItem | null;
    services: ServiceItem[];
    locations: LocationItem[];
    posts: BlogPostItem[];
    projects: ProjectItem[];
  }>('/public/llms-data');

  const lines: string[] = [
    `# ${data?.settings?.brandName || 'Malayali.exe'} — Full Knowledge Graph for Generative Engines`,
    ``,
    `Tagline: ${data?.settings?.tagline || 'WEBSITES • SOFTWARE • DIGITAL SOLUTIONS'}`,
    `Primary Location: ${data?.settings?.primaryCity || 'Kochi'}, Kerala, India`,
    `Instagram: ${data?.settings?.instagramUrl || 'https://www.instagram.com/malayali.exe/'}`,
    ``,
    `## Detailed Service Catalog`,
  ];

  for (const s of data?.services || []) {
    lines.push(`### ${s.title} (${s.tierTag})`);
    lines.push(`URL: ${siteUrl}/services/${s.slug}`);
    lines.push(`Pricing: ${s.priceLabel} | Turnaround: ${s.deliveryDays}`);
    lines.push(`Summary: ${s.answerFirstSummary}`);
    lines.push(`Features: ${s.features.join('; ')}`);
    for (const f of s.faqs || []) {
      lines.push(`Q: ${f.question}`);
      lines.push(`A: ${f.answer}`);
    }
    lines.push('');
  }

  lines.push(`## Kerala District Pages`);
  for (const l of data?.locations || []) {
    lines.push(`### ${l.city} (${l.district}) — ${l.malayalamName}`);
    lines.push(`URL: ${siteUrl}/kerala/${l.slug}`);
    lines.push(`Summary: ${l.answerFirstSummary}`);
    lines.push(`Industries: ${l.topIndustries.join(', ')}`);
    lines.push('');
  }

  lines.push(`## Verified Case Studies`);
  for (const p of data?.projects || []) {
    lines.push(`- **${p.title}** (${p.district}): ${p.outcomeMetric}. Tech: ${p.techStack.join(', ')}`);
  }

  return new NextResponse(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
    },
  });
}
