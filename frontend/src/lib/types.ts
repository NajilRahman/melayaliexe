export type VibeMode = 'en' | 'manglish' | 'ml';

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ServiceItem {
  _id: string;
  slug: string;
  title: string;
  malayalamTitle?: string;
  tierTag: string;
  serviceType?: 'package' | 'discipline';
  startingPriceInr: number;
  priceLabel: string;
  deliveryDays: string;
  shortTagline: string;
  answerFirstSummary: string;
  body: string;
  whatWeBuild?: string[];
  features: string[];
  deliverables: string[];
  technologies?: string[];
  idealFor: string[];
  relatedProjectSlugs?: string[];
  keywords: string[];
  faqs: FaqItem[];
  metaTitle: string;
  metaDescription: string;
  featured: boolean;
  displayOrder: number;
  status: 'draft' | 'published';
  seoAudit?: SeoAuditResult;
}

export interface LocationItem {
  _id: string;
  slug: string;
  city: string;
  district: string;
  malayalamName: string;
  heroTitle: string;
  heroSubtitle: string;
  answerFirstSummary: string;
  localInsight: string;
  body: string;
  topIndustries: string[];
  nearbyHubs: string[];
  keywords: string[];
  faqs: FaqItem[];
  metaTitle: string;
  metaDescription: string;
  status: 'draft' | 'published';
  seoAudit?: SeoAuditResult;
}

export type ProjectCategory = 'Websites' | 'E-commerce' | 'Software' | 'UI/UX';
export type ProjectKind = 'concept' | 'client';

export interface ProjectItem {
  _id: string;
  slug: string;
  title: string;
  clientName: string;
  district: string;
  industry: string;
  category: ProjectCategory;
  projectKind: ProjectKind;
  tierTag: string;
  summary: string;
  heroImage: string;
  desktopPreviewImage?: string;
  mobilePreviewImage?: string;
  objectives?: string[];
  challenge: string;
  designApproach?: string;
  developmentApproach?: string;
  solution: string;
  outcomeMetric: string;
  actualOutcomes?: string[];
  techStack: string[];
  liveUrl?: string;
  accentLabel: string;
  featured: boolean;
  status: 'draft' | 'published';
}

export interface BlogPostItem {
  _id: string;
  slug: string;
  title: string;
  category: string;
  coverImage?: string;
  readingTimeMinutes: number;
  answerFirstSummary: string;
  body: string;
  keywords: string[];
  faqs: FaqItem[];
  metaTitle: string;
  metaDescription: string;
  publishedAt: string;
  status: 'draft' | 'published';
  seoAudit?: SeoAuditResult;
}

export interface HeroShowcaseTab {
  id: string;
  tabLabel: string;
  brandName: string;
  domain: string;
  navItems: string[];
  location: string;
  headline: string;
  sub: string;
  cta: string;
  image: string;
  slug: string;
  tier: string;
  chips: string[];
}

export interface EstimatorTier {
  id: string;
  label: string;
  sub: string;
  basePrice: number;
  maxPrice: number;
  minDays: number;
  maxDays: number;
  timelineLabel: string;
  active: boolean;
}

export interface EstimatorScale {
  id: string;
  label: string;
  pagesNote: string;
  extraPrice: number;
  extraDays: number;
}

export interface EstimatorAddon {
  id: string;
  label: string;
  category: string;
  description: string;
  price: number;
  extraDays: number;
  active: boolean;
}

export interface EstimatorConfigItem {
  headline: string;
  subheadline: string;
  hostingDisclaimer: string;
  expressMultiplierFee: number;
  expressTimelineNote: string;
  tiers: EstimatorTier[];
  scales: EstimatorScale[];
  addons: EstimatorAddon[];
}

export interface SiteSettingsItem {
  brandName: string;
  malayalamBrandName: string;
  tagline: string;
  primaryCity: string;
  primaryDistrict: string;
  siteUrl: string;
  instagramUrl: string;
  whatsappNumber: string;
  email: string;
  statusBannerText: string;
  slotsAvailableText: string;
  heroCopy: {
    en: { badge: string; headline: string; subheadline: string; ctaPrimary: string };
    manglish: { badge: string; headline: string; subheadline: string; ctaPrimary: string };
    ml: { badge: string; headline: string; subheadline: string; ctaPrimary: string };
  };
  heroShowcases?: HeroShowcaseTab[];
  sameAsLinks: string[];
  llmsCustomNotes: string;
  testimonials: Array<{
    name: string;
    business: string;
    district: string;
    quote: string;
    rating: number;
  }>;
}

export interface SeoAuditResult {
  score: number;
  wordCount: number;
  checks: Array<{
    id: string;
    label: string;
    passed: boolean;
    hint: string;
  }>;
}

export interface LeadItem {
  _id: string;
  name: string;
  phone: string;
  email?: string;
  businessName?: string;
  district?: string;
  serviceInterest?: string;
  estimatedBudget?: string;
  dealValueInr?: number;
  message?: string;
  source: 'meta_ig' | 'meta_fb' | 'website_form' | 'chaya_estimator' | 'whatsapp_click' | 'manual';
  status: 'new' | 'contacted' | 'discovery' | 'proposal_sent' | 'won' | 'lost';
  priority: 'hot' | 'warm' | 'normal';
  isDuplicate: boolean;
  submittedAt: string;
  submittedAtIst: string;
  ingestedAt: string;
  ingestedAtIst?: string;
  firstContactedAt?: string;
  firstContactedAtIst?: string;
  responseTimeMinutes?: number;
  followUpAt?: string;
  tags: string[];
  notes: Array<{ text: string; author: string; createdAt: string }>;
  estimatorBreakdown?: {
    packageTier?: string;
    timeline?: string;
    addOns?: string[];
    estimatedRange?: string;
  };
  meta?: {
    leadgenId?: string;
    formId?: string;
    formName?: string;
    adName?: string;
    adsetName?: string;
    campaignName?: string;
    platform?: string;
    isTest?: boolean;
    rawFieldData?: Array<{ name: string; values: string[] }>;
    capiEventsSent?: Array<{
      eventName: string;
      sentAt: string;
      status: 'sent' | 'failed';
      responseCode?: number;
    }>;
  };
}
