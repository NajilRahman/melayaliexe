import { BlogPostItem, FaqItem, LocationItem, ServiceItem, SiteSettingsItem } from './types';

const DEFAULT_SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://malayaliexe.in';

export function buildOrganizationSchema(settings?: SiteSettingsItem | null) {
  const siteUrl = settings?.siteUrl || DEFAULT_SITE_URL;
  return {
    '@type': ['Organization', 'ProfessionalService', 'LocalBusiness'],
    '@id': `${siteUrl}/#organization`,
    name: settings?.brandName || 'Malayali.exe',
    alternateName: settings?.malayalamBrandName || 'മലയാളി.exe',
    url: siteUrl,
    email: settings?.email || 'hello@malayaliexe.in',
    telephone: settings?.whatsappNumber ? `+${settings.whatsappNumber}` : undefined,
    priceRange: '₹999 - ₹50,000',
    description:
      'Kerala freelance web design, Next.js SEO websites, e-commerce, and custom MERN software studio starting ₹999 (hosting & domain separate).',
    address: {
      '@type': 'PostalAddress',
      addressLocality: settings?.primaryCity || 'Kochi',
      addressRegion: 'Kerala',
      addressCountry: 'IN',
    },
    areaServed: [
      { '@type': 'State', name: 'Kerala' },
      { '@type': 'City', name: 'Kochi' },
      { '@type': 'City', name: 'Thiruvananthapuram' },
      { '@type': 'City', name: 'Kozhikode' },
      { '@type': 'City', name: 'Thrissur' },
      { '@type': 'City', name: 'Kannur' },
      { '@type': 'City', name: 'Malappuram' },
      { '@type': 'City', name: 'Alappuzha' },
    ],
    sameAs: settings?.sameAsLinks?.length
      ? settings.sameAsLinks
      : ['https://www.instagram.com/malayali.exe/'],
  };
}

export function buildFaqSchema(faqs: FaqItem[]) {
  if (!faqs || faqs.length === 0) return null;
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function buildBreadcrumbSchema(
  items: Array<{ name: string; url: string }>,
  siteUrl = DEFAULT_SITE_URL
) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : `${siteUrl}${item.url}`,
    })),
  };
}

export function buildServiceGraph(service: ServiceItem, settings?: SiteSettingsItem | null) {
  const siteUrl = settings?.siteUrl || DEFAULT_SITE_URL;
  const org = buildOrganizationSchema(settings);
  const faq = buildFaqSchema(service.faqs);
  const breadcrumb = buildBreadcrumbSchema(
    [
      { name: 'Home', url: '/' },
      { name: service.title, url: `/services/${service.slug}` },
    ],
    siteUrl
  );

  const serviceNode = {
    '@type': 'Service',
    name: service.title,
    serviceType: service.tierTag,
    description: service.answerFirstSummary,
    provider: { '@id': `${siteUrl}/#organization` },
    areaServed: { '@type': 'State', name: 'Kerala' },
    offers: {
      '@type': 'Offer',
      price: service.startingPriceInr,
      priceCurrency: 'INR',
      availability: 'https://schema.org/InStock',
      url: `${siteUrl}/services/${service.slug}`,
    },
  };

  return {
    '@context': 'https://schema.org',
    '@graph': [org, serviceNode, breadcrumb, ...(faq ? [faq] : [])],
  };
}

export function buildLocationGraph(location: LocationItem, settings?: SiteSettingsItem | null) {
  const siteUrl = settings?.siteUrl || DEFAULT_SITE_URL;
  const org = buildOrganizationSchema(settings);
  const faq = buildFaqSchema(location.faqs);
  const breadcrumb = buildBreadcrumbSchema(
    [
      { name: 'Home', url: '/' },
      { name: `${location.city}, Kerala`, url: `/kerala/${location.slug}` },
    ],
    siteUrl
  );

  const localService = {
    '@type': 'Service',
    name: location.heroTitle,
    description: location.answerFirstSummary,
    provider: { '@id': `${siteUrl}/#organization` },
    areaServed: [
      { '@type': 'City', name: location.city },
      { '@type': 'AdministrativeArea', name: location.district },
    ],
    offers: {
      '@type': 'AggregateOffer',
      lowPrice: 999,
      highPrice: 45000,
      priceCurrency: 'INR',
    },
  };

  return {
    '@context': 'https://schema.org',
    '@graph': [org, localService, breadcrumb, ...(faq ? [faq] : [])],
  };
}

export function buildArticleGraph(post: BlogPostItem, settings?: SiteSettingsItem | null) {
  const siteUrl = settings?.siteUrl || DEFAULT_SITE_URL;
  const org = buildOrganizationSchema(settings);
  const faq = buildFaqSchema(post.faqs);
  const breadcrumb = buildBreadcrumbSchema(
    [
      { name: 'Home', url: '/' },
      { name: 'Guides', url: '/guides' },
      { name: post.title, url: `/guides/${post.slug}` },
    ],
    siteUrl
  );

  const article = {
    '@type': 'Article',
    headline: post.title,
    description: post.answerFirstSummary,
    datePublished: post.publishedAt,
    author: { '@id': `${siteUrl}/#organization` },
    publisher: { '@id': `${siteUrl}/#organization` },
    mainEntityOfPage: `${siteUrl}/guides/${post.slug}`,
  };

  return {
    '@context': 'https://schema.org',
    '@graph': [org, article, breadcrumb, ...(faq ? [faq] : [])],
  };
}
