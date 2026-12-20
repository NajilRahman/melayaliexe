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

export interface ISpatialCardItem {
  step: string;
  title: string;
  desc: string;
  rate: string;
  image: string;
  href: string;
}

export interface IStudioPrinciple {
  code: string;
  title: string;
  desc: string;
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
  homeContent: {
    pricingEyebrow: string;
    pricingHeadline: string;
    spatialEyebrow: string;
    spatialHeadline: string;
    spatialSubtitle: string;
    spatialCards: ISpatialCardItem[];
    workEyebrow: string;
    workHeadline: string;
    capabilitiesEyebrow: string;
    capabilitiesHeadline: string;
    keralaEyebrow: string;
    keralaHeadline: string;
    keralaMapImage: string;
    studioCardEyebrow: string;
    studioCardTitle: string;
    studioCardBody: string;
    studioCardImage: string;
    guidesHeadline: string;
    ctaEyebrow: string;
    ctaHeadline: string;
    homeFaqs: Array<{ question: string; answer: string }>;
  };
  studioContent: {
    heroEyebrow: string;
    heroTitle: string;
    heroDescription: string;
    heroImage: string;
    storyEyebrow: string;
    storyTitle: string;
    storyParagraphs: string[];
    principles: IStudioPrinciple[];
    techStack: string[];
    availabilityTitle: string;
    availabilityBody: string;
  };
  processContent: {
    heroEyebrow: string;
    heroTitle: string;
    heroDescription: string;
    ctaEyebrow: string;
    ctaTitle: string;
    ctaLabel: string;
  };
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

const DEFAULT_SPATIAL_CARDS: ISpatialCardItem[] = [
  {
    step: '01',
    title: 'Chaya Brief',
    desc: '15-minute scope lock on WhatsApp.',
    rate: 'Starter • ₹999',
    image: '/images/studio-desk.jpg',
    href: '/process',
  },
  {
    step: '02',
    title: 'Google & AI Search',
    desc: 'Fast Next.js pages built to be found.',
    rate: 'Business • ₹2,999',
    image: '/images/concept-cafe.jpg',
    href: '/services/seo-visibility',
  },
  {
    step: '03',
    title: 'Direct UPI Store',
    desc: 'Zero-commission D2C storefront.',
    rate: 'Commerce • ₹4,999',
    image: '/images/concept-spice.jpg',
    href: '/work/malabar-spice-d2c-concept',
  },
  {
    step: '04',
    title: 'Live Lead CRM',
    desc: 'Meta ad webhooks + IST tracking.',
    rate: 'Software • ₹9,999',
    image: '/images/concept-crm.jpg',
    href: '/work/malayali-crm-meta-automation-concept',
  },
];

const DEFAULT_HOME_FAQS = [
  {
    question: 'What is included in the ₹999 website package?',
    answer:
      'Starter.exe begins at ₹999 for a clean static or multi-section starter website delivered in 1–3 working days. Hosting and domain are billed separately.',
  },
  {
    question: 'What are your rates for business websites, e-commerce, and custom CRM software?',
    answer:
      'Business websites with SEO & CMS start at ₹2,999, e-commerce stores start at ₹4,999, and custom MERN software or CRMs start at ₹9,999. Hosting and domain separate.',
  },
  {
    question: 'How does Malayali.exe help Kerala businesses get found on Google & AI search?',
    answer:
      'We build fast mobile-first pages with clear local Kerala district coverage and structured business information so search engines and AI assistants can accurately recommend you.',
  },
  {
    question: 'What kind of projects do you build?',
    answer:
      'Everything from single-page café and clinic websites starting at ₹999 to commission-free D2C stores (₹4,999+) and custom WhatsApp/CRM automation tools (₹9,999+).',
  },
];

const DEFAULT_PRINCIPLES: IStudioPrinciple[] = [
  {
    code: '01',
    title: 'Direct Builder Collaboration',
    desc: 'When you message Malayali.exe, you speak directly with the person designing your layout, writing your Next.js/MERN code, and configuring your SEO—never bounced across account managers.',
  },
  {
    code: '02',
    title: 'Performance Before Decoration',
    desc: 'Kerala users browse predominantly on mobile 4G/5G links. We prioritize sub-1.5s first load, clean HTML semantics, and accessible typography over bloated visual clutter.',
  },
  {
    code: '03',
    title: 'Honest Freelance Economics',
    desc: 'Static starter websites begin at ₹999 and custom software at ₹9,999, with domain and hosting kept transparently in your own name at actual registrar cost.',
  },
  {
    code: '04',
    title: 'Engineered for Search & AI Discovery',
    desc: 'Every business site is structured cleanly for Google search, Google Maps across Kerala districts, and modern AI discovery.',
  },
];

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
        badge: { type: String, default: 'KERALA WEB & SOFTWARE STUDIO' },
        headline: { type: String, default: 'Websites & Software built for Kerala.' },
        subheadline: {
          type: String,
          default:
            'Static from ₹999 • Business ₹2,999 • Store ₹4,999 • Software ₹9,999. Hosting separate.',
        },
        ctaPrimary: { type: String, default: 'Start a Project' },
      },
      manglish: {
        badge: { type: String, default: 'NAADAN VIBE • GLOBAL CODE' },
        headline: {
          type: String,
          default: 'Chaya kudikkunna neram kondu business online aakkam.',
        },
        subheadline: {
          type: String,
          default:
            '₹999 static • ₹2,999 business • ₹4,999 store • ₹9,999 CRM. Hosting separate.',
        },
        ctaPrimary: { type: String, default: 'Start Cheyyam' },
      },
      ml: {
        badge: { type: String, default: 'കേരളത്തിലെ ബിസിനസ്സുകൾക്കായി' },
        headline: { type: String, default: 'നിങ്ങളുടെ ബിസിനസ്സിന് സ്മാർട്ട് ഡിജിറ്റൽ മുഖം.' },
        subheadline: {
          type: String,
          default:
            '₹999 മുതൽ സ്റ്റാറ്റിക് • ₹2,999 ബിസിനസ് • ₹4,999 ഇ-കൊമേഴ്‌സ് • ₹9,999 സോഫ്റ്റ്‌വെയർ.',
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
    homeContent: {
      pricingEyebrow: { type: String, default: 'PRICING • HOSTING & DOMAIN SEPARATE' },
      pricingHeadline: { type: String, default: 'Start at ₹999. Scale to Custom Software.' },
      spatialEyebrow: { type: String, default: 'BUILD JOURNEY' },
      spatialHeadline: {
        type: String,
        default: 'Modular clay architecture that comes together fast.',
      },
      spatialSubtitle: {
        type: String,
        default: 'From your first message to live search ranking, payments, and lead automation.',
      },
      spatialCards: {
        type: [
          {
            step: String,
            title: String,
            desc: String,
            rate: String,
            image: String,
            href: String,
          },
        ],
        default: DEFAULT_SPATIAL_CARDS,
      },
      workEyebrow: { type: String, default: 'SELECTED CONCEPTS & BUILDS' },
      workHeadline: { type: String, default: 'Crafted in clay. Built for speed.' },
      capabilitiesEyebrow: { type: String, default: 'CAPABILITIES' },
      capabilitiesHeadline: { type: String, default: 'Six core services. Zero bloat.' },
      keralaEyebrow: { type: String, default: 'ALL 14 KERALA DISTRICTS' },
      keralaHeadline: { type: String, default: 'Local SEO engineered across Kerala.' },
      keralaMapImage: { type: String, default: '/images/clay-kerala-map.jpg' },
      studioCardEyebrow: { type: String, default: 'INDEPENDENT STUDIO' },
      studioCardTitle: { type: String, default: 'Direct engineering. Zero agency overhead.' },
      studioCardBody: {
        type: String,
        default:
          'Speak directly with the builder from brief to launch across Next.js, MERN, and Kerala SEO.',
      },
      studioCardImage: { type: String, default: '/images/studio-desk.jpg' },
      guidesHeadline: { type: String, default: 'Kerala Business Guides' },
      ctaEyebrow: { type: String, default: 'START YOUR PROJECT' },
      ctaHeadline: { type: String, default: 'Ready to build? Send a quick brief.' },
      homeFaqs: {
        type: [{ question: String, answer: String }],
        default: DEFAULT_HOME_FAQS,
      },
    },
    studioContent: {
      heroEyebrow: { type: String, default: 'STUDIO • INDEPENDENT DIGITAL ENGINEERING' },
      heroTitle: {
        type: String,
        default:
          'Malayali.exe — Websites & Software built for businesses that refuse to blend in.',
      },
      heroDescription: {
        type: String,
        default:
          'Independent Kerala web & software studio under @malayali.exe—bringing tactile craft, Next.js speed, and real software within reach.',
      },
      heroImage: { type: String, default: '/images/studio-desk.jpg' },
      storyEyebrow: { type: String, default: 'WHY KERALA BUSINESSES' },
      storyTitle: { type: String, default: 'Local nuance meets modern web engineering.' },
      storyParagraphs: {
        type: [String],
        default: [
          'Across Kerala—from Fort Kochi cafes and Thrissur clinics to Kozhikode D2C spice makers and Gulf-managed ventures—countless strong businesses still depend solely on Instagram profiles or slow ₹15,000+ template websites that fail to convert Google searches.',
          'We speak both the business reality of Kerala (WhatsApp-first customer flows, UPI checkout habits, Malayalam & English audiences) and modern software engineering (Next.js SSR, Express MVC APIs, MongoDB, and Meta Lead Ads webhooks).',
        ],
      },
      principles: {
        type: [{ code: String, title: String, desc: String }],
        default: DEFAULT_PRINCIPLES,
      },
      techStack: {
        type: [String],
        default: [
          'Next.js (App Router)',
          'React & TypeScript',
          'Node.js & Express MVC',
          'MongoDB & Mongoose',
          'Tailwind CSS',
          'Framer Motion & GSAP',
          'Meta Graph & CAPI',
          'Razorpay UPI Integration',
        ],
      },
      availabilityTitle: {
        type: String,
        default: 'Based in Kerala. Collaborating across all 14 districts & GCC.',
      },
      availabilityBody: {
        type: String,
        default:
          'Smooth remote collaboration via WhatsApp, Google Meet, and live staging links in IST & GST time zones.',
      },
    },
    processContent: {
      heroEyebrow: { type: String, default: 'EXECUTION PROCESS • 01 TO 06' },
      heroTitle: { type: String, default: 'From WhatsApp brief to live build—zero friction.' },
      heroDescription: {
        type: String,
        default:
          '₹999 static launches in 1–3 days up to custom MERN CRM software across six clear steps.',
      },
      ctaEyebrow: { type: String, default: 'Step 01 Starts Here' },
      ctaTitle: { type: String, default: 'Ready to send your project brief?' },
      ctaLabel: { type: String, default: 'Start Step 01' },
    },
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
