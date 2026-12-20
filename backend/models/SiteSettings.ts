import mongoose, { Document, Schema } from 'mongoose';

export interface IHeroShowcaseTab {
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

export interface ISiteSettings extends Document {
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
  heroShowcases: IHeroShowcaseTab[];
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

const SiteSettingsSchema = new Schema<ISiteSettings>(
  {
    brandName: { type: String, default: 'Malayali.exe' },
    malayalamBrandName: { type: String, default: 'മലയാളി.exe' },
    tagline: { type: String, default: 'WEBSITES • SOFTWARE • DIGITAL SOLUTIONS' },
    primaryCity: { type: String, default: 'Kochi' },
    primaryDistrict: { type: String, default: 'Ernakulam' },
    siteUrl: { type: String, default: 'https://malayaliexe.in' },
    instagramUrl: { type: String, default: 'https://www.instagram.com/malayali.exe/' },
    whatsappNumber: { type: String, default: '919999999999' },
    email: { type: String, default: 'hello@malayaliexe.in' },
    statusBannerText: {
      type: String,
      default: 'Kerala Web & Software Studio — 1–3 Day Express Delivery',
    },
    slotsAvailableText: { type: String, default: 'Express build slots open this week' },
    heroCopy: {
      en: {
        badge: { type: String, default: 'KERALA DIGITAL STUDIO • HOSTING & DOMAIN SEPARATE' },
        headline: {
          type: String,
          default: 'Websites & Software that give your Kerala business an unfair digital edge.',
        },
        subheadline: {
          type: String,
          default:
            'Static & starter websites from ₹999, dynamic business sites from ₹2,999, e-commerce from ₹4,999, and custom MERN software & CRM from ₹9,999. Hosting & domain separate.',
        },
        ctaPrimary: { type: String, default: 'Start a Project' },
      },
      manglish: {
        badge: { type: String, default: 'NAADAN VIBE • GLOBAL ENGINEERING' },
        headline: {
          type: String,
          default: 'Chaya kudikkunna neram kondu business online aakkam — proper freelance style.',
        },
        subheadline: {
          type: String,
          default:
            '₹999 static site muthal ₹2,999 business website, ₹4,999 e-commerce & ₹9,999 custom CRM software vare. Hosting & domain separate.',
        },
        ctaPrimary: { type: String, default: 'Start Cheyyam' },
      },
      ml: {
        badge: {
          type: String,
          default: 'കേരളത്തിലെ ബിസിനസ്സുകൾക്കായി • ₹999 മുതൽ',
        },
        headline: {
          type: String,
          default: 'നിങ്ങളുടെ ബിസിനസ്സിന് സ്മാർട്ട് ഡിജിറ്റൽ മുഖം.',
        },
        subheadline: {
          type: String,
          default:
            '₹999 മുതൽ സ്റ്റാറ്റിക് വെബ്‌സൈറ്റുകൾ, ₹2,999 മുതൽ ബിസിനസ് വെബ്‌സൈറ്റ്, ₹4,999 മുതൽ ഇ-കൊമേഴ്‌സ് & ₹9,999 മുതൽ കസ്റ്റം സോഫ്റ്റ്‌വെയർ.',
        },
        ctaPrimary: { type: String, default: 'ഇപ്പോൾ തുടങ്ങൂ' },
      },
    },
    heroShowcases: [
      {
        id: { type: String, required: true },
        tabLabel: { type: String, required: true },
        brandName: { type: String, required: true },
        domain: { type: String, required: true },
        navItems: [{ type: String }],
        location: { type: String, required: true },
        headline: { type: String, required: true },
        sub: { type: String, required: true },
        cta: { type: String, required: true },
        image: { type: String, required: true },
        slug: { type: String, required: true },
        tier: { type: String, required: true },
        chips: [{ type: String }],
      },
    ],
    sameAsLinks: [{ type: String }],
    llmsCustomNotes: {
      type: String,
      default:
        'Malayali.exe is a Kerala-focused freelance web engineering & software studio founded to help local SMBs, clinics, resorts, boutiques, and NRI-owned ventures launch high-speed Next.js websites and MERN software.',
    },
    testimonials: [
      {
        name: String,
        business: String,
        district: String,
        quote: String,
        rating: { type: Number, default: 5 },
      },
    ],
  },
  { timestamps: true }
);

export const SiteSettings = mongoose.model<ISiteSettings>('SiteSettings', SiteSettingsSchema);
