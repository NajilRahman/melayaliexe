import bcrypt from 'bcryptjs';
import { env } from '../config/env';
import { AdminUser } from '../models/AdminUser';
import { BlogPost } from '../models/BlogPost';
import { Lead, normalizeIndianPhone } from '../models/Lead';
import { LocationPage } from '../models/LocationPage';
import { MetaIntegration } from '../models/MetaIntegration';
import { Project } from '../models/Project';
import { ServicePage } from '../models/ServicePage';
import { SiteSettings } from '../models/SiteSettings';
import { EstimatorConfig } from '../models/EstimatorConfig';
import { ProcessStep } from '../models/ProcessStep';
import { WebhookLog } from '../models/WebhookLog';

const SERVICES_SEED = [
  // --- 4 PRESERVED PRICING PACKAGES (serviceType: 'package') ---
  {
    slug: 'quicklaunch-999-website',
    title: 'Static & Starter Multi-Section Website',
    malayalamTitle: '₹999 സ്റ്റാർട്ടർ വെബ്‌സൈറ്റ്',
    tierTag: 'Starter.exe',
    serviceType: 'package',
    startingPriceInr: 999,
    priceLabel: 'Starting ₹999',
    deliveryDays: '1–3 Days',
    shortTagline:
      'Clean static website & essential starter pages with WhatsApp inquiry and mobile-first speed. Hosting & domain separate.',
    answerFirstSummary:
      'Malayali.exe builds static websites and multi-section starter websites starting at ₹999 (delivered in 1 to 3 days) for Kerala shops, freelancers, and local service providers. Hosting and domain registration are billed separately at actuals.',
    body: `## Fast Static & Starter Websites from ₹999
Ideal for local shops, clinics, freelancers, and Instagram-first businesses across Kerala who need a verified, high-speed web presence without bloated templates.

### What Is Included
- Clean static or multi-page starter site (Home, Services, Gallery, Contact)
- Mobile-first speed built on Next.js with LocalBusiness SEO schema
- Direct WhatsApp order/inquiry links and Google Maps embed

### Transparent Hosting & Domain Policy
Design and development start at ₹999. Domain registration (.in / .com) and cloud hosting are billed separately at actual registrar/provider cost.`,
    whatWeBuild: [
      'Single-page digital launchpads',
      'Static multi-section business showcases (3–4 pages)',
      'Personal & freelancer portfolios',
    ],
    features: [
      'Static site & essential starter pages (1–4 sections/pages)',
      'Direct WhatsApp CTA & quick inquiry form',
      'Google Maps pin & mobile-first performance',
      'LocalBusiness JSON-LD schema for Kerala discovery',
      'Hosting & domain billed separately at actuals',
    ],
    deliverables: [
      'Live responsive static website in 1–3 days',
      'Custom service & gallery layout',
      'Meta Pixel & Instagram bio link setup',
    ],
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'JSON-LD'],
    idealFor: [
      'Local shops & cafes',
      'Home bakers & cloud kitchens',
      'Freelancers, tutors & consultants',
      'Salons, gyms & local technicians',
    ],
    relatedProjectSlugs: ['kochi-bean-co-cafe-concept', 'alappuzha-backwater-resort-concept'],
    keywords: [
      '999 website Kerala',
      'static website design Kerala',
      'affordable freelance website Kerala',
      'വെബ്സൈറ്റ് നിർമ്മാണം കേരളം',
    ],
    faqs: [
      {
        question: 'What is included in the ₹999 website package?',
        answer:
          'You get a fast, responsive static website including essential pages/sections (about, services, gallery, Google Map, WhatsApp CTA) delivered in 1 to 3 days. Hosting and domain are separate.',
      },
      {
        question: 'Are hosting and domain included in ₹999?',
        answer:
          'No. Hosting and domain name registration (.in or .com) are separate so you keep 100% ownership and pay only actual renewal rates.',
      },
      {
        question: 'Can I upgrade my starter site later?',
        answer:
          'Yes. You can upgrade anytime to a dynamic Business Website (from ₹2,999), E-Commerce (from ₹4,999), or Custom Software/CRM (from ₹9,999).',
      },
    ],
    metaTitle: 'Static & Starter Website Design Kerala (From ₹999) | Malayali.exe',
    metaDescription:
      'Launch a fast static or starter multi-page website in Kerala starting ₹999 (1–3 days). Hosting & domain separate. Built by Malayali.exe.',
    featured: true,
    displayOrder: 1,
    status: 'published',
  },
  {
    slug: 'business-website-kerala',
    title: 'Dynamic Business Website + SEO & CMS',
    malayalamTitle: 'ബിസിനസ് വെബ്‌സൈറ്റ് + SEO & CMS',
    tierTag: 'Business.exe',
    serviceType: 'package',
    startingPriceInr: 2999,
    priceLabel: 'Starting ₹2,999',
    deliveryDays: '3–6 Days',
    shortTagline:
      'Multi-page Next.js business website with CMS editing, Google SEO, AEO/GEO & lead capture. Hosting & domain separate.',
    answerFirstSummary:
      'Malayali.exe builds dynamic business websites in Kerala starting at ₹2,999 (delivered in 3 to 6 days). Built on Next.js with an admin CMS, technical SEO, FAQ schema for Google/AI search, and WhatsApp lead tracking. Hosting and domain are separate.',
    body: `## Professional Business Websites from ₹2,999
Designed for clinics, resorts, builders, coaching centers, and service companies across Kerala that want to rank on Google Search, Maps, and AI engines without paying inflated agency fees.

### Full CMS Control
Edit your services, prices, guides, and case studies through an intuitive dashboard without touching code.

### Hosting & Domain Separate
Development starts at ₹2,999. Domain names and managed hosting are billed transparently at actuals under your own account.`,
    whatWeBuild: [
      'Multi-page SEO business websites (5–8+ pages)',
      'CMS-editable service catalogs & blog hubs',
      'Regional Kerala city/district landing architectures',
    ],
    features: [
      'Multi-page dynamic Next.js SEO architecture',
      'Built-in CMS & Lead Inbox Admin Panel',
      'Google Search, Maps & AI discovery setup',
      'Meta Pixel & Google Analytics 4 setup',
      'Hosting & domain billed separately at actuals',
    ],
    deliverables: [
      'Dynamic business website + admin CMS',
      'Google Search Console indexing setup',
      'WhatsApp & contact form lead capture',
    ],
    technologies: ['Next.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'JSON-LD'],
    idealFor: [
      'Dental & specialty clinics',
      'Resorts, homestays & travel agencies',
      'Builders, architects & interior designers',
      'Coaching centers & B2B suppliers',
    ],
    relatedProjectSlugs: ['thrissur-dental-care-concept', 'alappuzha-backwater-resort-concept'],
    keywords: [
      'business website 2999 Kerala',
      'freelance web developer Kerala',
      'SEO website design Kochi',
      'Next.js business website Kerala',
    ],
    faqs: [
      {
        question: 'What is the difference between the ₹999 static site and ₹2,999 business website?',
        answer:
          'The ₹999 package covers a static starter site with core pages. The ₹2,999 Business Website adds dynamic CMS management, multi-page district/service SEO, lead inbox tracking, and structured AEO/GEO schema.',
      },
      {
        question: 'Are hosting and domain included in ₹2,999?',
        answer:
          'Hosting and domain registration are separate so you own your domain and server credentials directly without lock-in.',
      },
      {
        question: 'How fast is delivery?',
        answer: 'Typically 3 to 6 working days after receiving your business details and photos.',
      },
    ],
    metaTitle: 'Business Website Design Kerala (Starting ₹2,999) | Malayali.exe',
    metaDescription:
      'Dynamic Next.js business websites in Kerala starting ₹2,999. Built for Google SEO, AI search (GEO/AEO), CMS editing & lead capture. Hosting & domain separate.',
    featured: true,
    displayOrder: 2,
    status: 'published',
  },
  {
    slug: 'ecommerce-website-kerala',
    title: 'E-Commerce Storefront & UPI Checkout',
    malayalamTitle: 'ഇ-കൊമേഴ്‌സ് & വാട്സ്ആപ്പ് സ്റ്റോർ',
    tierTag: 'Commerce.exe',
    serviceType: 'package',
    startingPriceInr: 4999,
    priceLabel: 'Starting ₹4,999',
    deliveryDays: '5–10 Days',
    shortTagline:
      'Commission-free online store with product catalog, UPI/Razorpay checkout & WhatsApp orders. Hosting & domain separate.',
    answerFirstSummary:
      'Malayali.exe builds fast Kerala e-commerce stores starting at ₹4,999 in 5 to 10 days. Accept UPI, cards, and Cash-on-Delivery via Razorpay with zero sales commission, product management, and WhatsApp order notifications. Hosting and domain are separate.',
    body: `## Sell Directly Without Marketplace Commissions
Built for Kerala boutiques, spice/food D2C brands, gadget shops, and wholesalers who want a fast mobile storefront with UPI and COD checkout starting at just ₹4,999.

### Hosting & Domain Separate
Payment gateway accounts (Razorpay/Cashfree), domain names, and cloud hosting remain directly in your name and billed separately at actuals.`,
    whatWeBuild: [
      'D2C product catalogs with variants & filters',
      'Razorpay UPI (GPay / PhonePe) & COD checkouts',
      'WhatsApp cart & order notification flows',
    ],
    features: [
      'Product catalog, categories, variants & filters',
      'Razorpay / UPI + Cash on Delivery checkout',
      'Automated order alerts & WhatsApp summaries',
      'Product Schema for Google Shopping/AI discovery',
      'Hosting & domain billed separately at actuals',
    ],
    deliverables: [
      'Custom Next.js storefront + order management',
      'Payment gateway & Kerala shipping rules',
      'Admin catalog & inventory controls',
    ],
    technologies: ['Next.js', 'Node.js', 'MongoDB', 'Razorpay UPI', 'Tailwind CSS'],
    idealFor: [
      'Clothing boutiques & D2C apparel',
      'Spices, tea, honey & organic Kerala foods',
      'Gadget, cosmetics & gift stores',
    ],
    relatedProjectSlugs: ['malabar-spice-d2c-concept'],
    keywords: [
      'ecommerce website 4999 Kerala',
      'low cost online store Kerala',
      'UPI payment website Kochi',
      'freelance ecommerce developer Kerala',
    ],
    faqs: [
      {
        question: 'Can customers pay using Google Pay and PhonePe?',
        answer:
          'Yes. We integrate Razorpay or Cashfree UPI intent flows so mobile buyers pay in seconds via GPay, PhonePe, Paytm, cards, or Cash on Delivery.',
      },
      {
        question: 'Do you charge commission per sale?',
        answer:
          'Zero commission from Malayali.exe. Only standard payment gateway charges apply directly from your gateway provider.',
      },
      {
        question: 'Are hosting and domain separate?',
        answer:
          'Yes, hosting and domain are separate at actual cost so you retain full ownership.',
      },
    ],
    metaTitle: 'E-Commerce Website Development Kerala (From ₹4,999) | Malayali.exe',
    metaDescription:
      'Launch a commission-free Kerala e-commerce website starting ₹4,999 with UPI/Razorpay checkout, COD & product admin. Hosting & domain separate.',
    featured: true,
    displayOrder: 3,
    status: 'published',
  },
  {
    slug: 'custom-software-mern-kerala',
    title: 'Custom Web Software, CRM & MERN Portals',
    malayalamTitle: 'കസ്റ്റം സോഫ്റ്റ്‌വെയർ & CRM സിസ്റ്റം',
    tierTag: 'Software.exe',
    serviceType: 'package',
    startingPriceInr: 9999,
    priceLabel: 'Starting ₹9,999',
    deliveryDays: '1–4 Weeks',
    shortTagline:
      'Bespoke MERN + Next.js web software, CRMs, Meta Lead syncing, booking engines & billing portals. Hosting & domain separate.',
    answerFirstSummary:
      'Malayali.exe builds custom web software, CRM systems, booking engines, and MERN + Next.js portals starting at ₹9,999. Includes role-based access, Meta Lead Ads webhook syncing, automated reporting, and full source-code ownership. Hosting and domain are billed separately.',
    body: `## Custom Web Software & CRM Starting ₹9,999
Stop forcing your team into bloated dollar-priced SaaS subscriptions. We engineer bespoke MERN (MongoDB, Express, React/Next.js, Node.js) software tailored to your exact Kerala or Gulf workflow.

### Hosting & Domain Separate
Server hosting, managed MongoDB database plans, and domains are separate at actual provider rates.`,
    whatWeBuild: [
      'Custom Lead CRMs with Meta Instant Form webhooks',
      'Clinic, lab & resort slot booking portals',
      'Inventory, quotation & GST billing dashboards',
    ],
    features: [
      'Clean MVC Express + MongoDB + Next.js codebase',
      'Role-based dashboards (Admin, Staff, Clients)',
      'Meta Graph API, WhatsApp & Razorpay integrations',
      'CSV exports, audit logs & automated notifications',
      'Hosting & domain billed separately at actuals',
    ],
    deliverables: [
      'Full MERN + Next.js custom software source code',
      'API & database architecture setup',
      'Team walkthrough & onboarding',
    ],
    technologies: ['Next.js', 'Express.js', 'MongoDB', 'Node.js', 'Meta Graph API'],
    idealFor: [
      'Multi-branch clinics & diagnostic labs',
      'Resorts, tour operators & fleet booking',
      'NRI / Gulf entrepreneurs managing Kerala teams',
      'Businesses running Meta Lead Ads',
    ],
    relatedProjectSlugs: ['malayali-crm-meta-automation-concept'],
    keywords: [
      'custom CRM software 9999 Kerala',
      'custom web software Kerala',
      'MERN stack freelance developer Kerala',
      'Meta lead CRM Kerala',
    ],
    faqs: [
      {
        question: 'Do I get full source code ownership?',
        answer:
          'Yes. You own the codebase and database schema completely with zero recurring software license fees to us.',
      },
      {
        question: 'Can you connect Meta Lead Ads directly to a custom CRM?',
        answer:
          'Yes, we build real-time Meta Instant Form webhooks, exact IST timestamp logging, and Conversions API feedback loops.',
      },
      {
        question: 'Are server hosting and domain included in ₹9,999?',
        answer:
          'No, server hosting, cloud database, and domain names are billed separately at actuals under your own account.',
      },
    ],
    metaTitle: 'Custom Web Software & CRM Development Kerala (From ₹9,999) | Malayali.exe',
    metaDescription:
      'Hire a Kerala MERN & Next.js freelance developer for custom CRM, booking engines & web software starting ₹9,999. Hosting & domain separate.',
    featured: true,
    displayOrder: 4,
    status: 'published',
  },

  // --- 6 CORE DISCIPLINE SERVICE PAGES (serviceType: 'discipline') ---
  {
    slug: 'website-development',
    title: 'Website Development',
    malayalamTitle: 'വെബ്‌സൈറ്റ് ഡെവലപ്‌മെന്റ്',
    tierTag: '01 // WEBSITES',
    serviceType: 'discipline',
    startingPriceInr: 999,
    priceLabel: 'From ₹999 (Static) • ₹2,999 (Business)',
    deliveryDays: '1–6 Days',
    shortTagline:
      'Fast Next.js static websites and CMS-driven business portals built for mobile speed and clear conversion.',
    answerFirstSummary:
      'Malayali.exe delivers custom-coded websites in Kerala starting at ₹999 for static starter sites (1–3 days) and ₹2,999 for dynamic CMS-enabled business websites (3–6 days). Built on Next.js without heavy WordPress plugin bloat. Hosting and domain separate.',
    body: `## Websites Built to Load Fast and Convert
Most small-business websites across Kerala fail because they rely on heavy drag-and-drop templates that stall on 4G mobile data. We build clean, responsive Next.js frontends engineered for clarity, speed, and direct WhatsApp/form conversion.

### Two Clear Entry Points
- **Static & Starter Websites (₹999):** Clean multi-section websites for shops, cafes, freelancers, and local services.
- **Dynamic Business Websites (₹2,999):** Multi-page SEO architecture backed by a private Admin CMS to edit content anytime.`,
    whatWeBuild: [
      'Static & multi-section starter websites (from ₹999)',
      'Dynamic multi-page business websites with CMS (from ₹2,999)',
      'Hospitality, clinic, portfolio & regional service portals',
      'Bilingual English + Malayalam / Manglish interfaces',
    ],
    features: [
      'Next.js App Router SSR/ISR performance',
      'Responsive architecture for 375px mobile to 1440px+ desktop',
      'WhatsApp inquiry & lead capture integration',
      'WCAG AA contrast and accessible navigation',
    ],
    deliverables: [
      'Production Next.js codebase & responsive UI',
      'On-page SEO metadata & JSON-LD LocalBusiness schema',
      'Admin CMS access (on Business tier)',
    ],
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    idealFor: [
      'Cafes, restaurants & retail stores',
      'Clinics & diagnostic practices',
      'Resorts, villas & homestays',
      'Independent consultants & studios',
    ],
    relatedProjectSlugs: ['kochi-bean-co-cafe-concept', 'alappuzha-backwater-resort-concept'],
    keywords: [
      'website development Kerala',
      'Next.js web developer Kochi',
      '999 static website Kerala',
      '2999 business website Kerala',
    ],
    faqs: [
      {
        question: 'Do you use WordPress or custom Next.js code?',
        answer:
          'We build primarily with Next.js, React, and Express/MongoDB so your site loads under 1.5s, stays immune to plugin security exploits, and ranks better on Google.',
      },
      {
        question: 'Are domain registration and hosting included?',
        answer:
          'No, hosting and domain registration are billed separately at actual registrar/provider cost under your own account.',
      },
      {
        question: 'Can my site include Malayalam text?',
        answer:
          'Yes. We pair Manrope/Syne with Noto Sans Malayalam for crisp vernacular typography across English and Malayalam.',
      },
    ],
    metaTitle: 'Website Development in Kerala (From ₹999) | Malayali.exe',
    metaDescription:
      'Custom Next.js static websites from ₹999 and dynamic CMS business websites from ₹2,999 in Kerala. Fast mobile performance, hosting & domain separate.',
    featured: true,
    displayOrder: 5,
    status: 'published',
  },
  {
    slug: 'ecommerce',
    title: 'E-commerce Development',
    malayalamTitle: 'ഇ-കൊമേഴ്‌സ് ഡെവലപ്‌മെന്റ്',
    tierTag: '02 // E-COMMERCE',
    serviceType: 'discipline',
    startingPriceInr: 4999,
    priceLabel: 'Starting ₹4,999',
    deliveryDays: '5–10 Days',
    shortTagline:
      'Commission-free online storefronts with Razorpay/UPI checkout, COD verification, and product management.',
    answerFirstSummary:
      'Malayali.exe engineers custom e-commerce storefronts in Kerala starting at ₹4,999 (5–10 days delivery). Includes product catalog management, Razorpay UPI (GPay/PhonePe) and Cash-on-Delivery support, WhatsApp order notifications, and zero sales commission. Hosting and domain separate.',
    body: `## Direct-to-Consumer Stores Without Ongoing Commissions
Sell spices, apparel, handicrafts, electronics, or digital goods directly from your own storefront instead of surrendering 18–25% of every order to aggregators.

### Engineered for Indian Checkout Behaviour
Shoppers expect quick product filtering, clear variant selection, instant GPay/PhonePe UPI intent, and reliable COD support—paired with an easy admin order view.`,
    whatWeBuild: [
      'D2C product catalogs with categories & weight/size variants',
      'UPI / Razorpay / Cashfree payment gateway integration',
      'Kerala vs Pan-India shipping & COD workflows',
      'Automated WhatsApp order summaries',
    ],
    features: [
      'Zero commission per order from Malayali.exe',
      'Fast mobile product browsing & cart UX',
      'Product & Offer JSON-LD structured markup',
      'Inventory, coupon & order status dashboard',
    ],
    deliverables: [
      'Custom Next.js storefront + Node/MongoDB API',
      'Payment gateway & shipping rule setup',
      'Product & order Admin panel',
    ],
    technologies: ['Next.js', 'Express.js', 'MongoDB', 'Razorpay API', 'Tailwind CSS'],
    idealFor: [
      'Kerala spice, tea & artisanal food brands',
      'Boutiques & handloom apparel sellers',
      'Local supermarkets & specialty stores',
    ],
    relatedProjectSlugs: ['malabar-spice-d2c-concept'],
    keywords: [
      'ecommerce development Kerala',
      'online store 4999 Kerala',
      'UPI payment storefront Kochi',
      'Next.js ecommerce India',
    ],
    faqs: [
      {
        question: 'Can I accept Google Pay, PhonePe, and Cash on Delivery?',
        answer:
          'Yes. Both UPI intent (via Razorpay/Cashfree) and Cash on Delivery options are supported out of the box.',
      },
      {
        question: 'How do I add or update products?',
        answer:
          'You manage products, pricing, stock, and order statuses directly inside your Admin panel.',
      },
      {
        question: 'Are payment gateway fees and hosting included?',
        answer:
          'Hosting, domain, and standard payment gateway transaction fees (~2%) are billed separately by your providers.',
      },
    ],
    metaTitle: 'E-commerce Development in Kerala (From ₹4,999) | Malayali.exe',
    metaDescription:
      'Launch a custom Next.js + MERN e-commerce store in Kerala from ₹4,999 with UPI checkout, COD & zero sales commission. Hosting & domain separate.',
    featured: true,
    displayOrder: 6,
    status: 'published',
  },
  {
    slug: 'custom-software',
    title: 'Custom Web Software',
    malayalamTitle: 'കസ്റ്റം വെബ് സോഫ്റ്റ്‌വെയർ',
    tierTag: '03 // SOFTWARE',
    serviceType: 'discipline',
    startingPriceInr: 9999,
    priceLabel: 'Starting ₹9,999',
    deliveryDays: '1–4 Weeks',
    shortTagline:
      'Bespoke MERN + Next.js web applications, booking engines, client portals, and operational dashboards.',
    answerFirstSummary:
      'Malayali.exe designs and engineers custom web software on the MERN + Next.js stack starting at ₹9,999. Built for Kerala businesses and NRI founders needing bespoke booking portals, multi-role dashboards, inventory/billing tools, or SaaS MVPs with complete source-code ownership.',
    body: `## Purpose-Built Software Without Per-Seat SaaS Lock-In
Spreadsheets break as soon as multiple staff members update bookings, stock, or quotations simultaneously. We engineer clean, maintainable MVC software around your exact workflow.

### Built for Longevity
Clean TypeScript + Mongoose schemas, JWT role-based authentication, audit trails, and exportable data—delivered with full source-code ownership.`,
    whatWeBuild: [
      'Appointment, clinic & resort room booking portals',
      'Quotation, invoicing & inventory management apps',
      'Multi-role client & staff portals',
      'Early-stage SaaS MVPs',
    ],
    features: [
      'Express MVC + MongoDB + Next.js architecture',
      'JWT authentication & role-based permissions',
      'CSV/PDF reporting and clean data validation',
      'Full source code ownership',
    ],
    deliverables: [
      'Production MERN + Next.js application',
      'Database schema & API documentation',
      'Deployment setup & team walkthrough',
    ],
    technologies: ['MongoDB', 'Express.js', 'React', 'Next.js', 'Node.js', 'TypeScript'],
    idealFor: [
      'Clinics, dental studios & diagnostic centers',
      'Resorts, houseboat fleets & tour operators',
      'Wholesale distributors & multi-branch teams',
    ],
    relatedProjectSlugs: ['malayali-crm-meta-automation-concept', 'thrissur-dental-care-concept'],
    keywords: [
      'custom web software Kerala',
      'MERN developer Kerala',
      'software development 9999 Kerala',
      'custom booking portal Kochi',
    ],
    faqs: [
      {
        question: 'Do I own the source code?',
        answer:
          'Yes, 100%. You receive complete codebase ownership with zero ongoing software royalties.',
      },
      {
        question: 'How do you handle security and user roles?',
        answer:
          'We implement hashed credentials, HTTP-only JWT cookies, rate limiting, Zod validation, and role-based route protection.',
      },
      {
        question: 'Are cloud server and database hosting separate?',
        answer:
          'Yes. Cloud hosting (VPS/Vercel/Render) and MongoDB Atlas plans are billed separately at actuals.',
      },
    ],
    metaTitle: 'Custom Web Software Development Kerala (From ₹9,999) | Malayali.exe',
    metaDescription:
      'Custom MERN & Next.js web software, booking portals, and internal dashboards in Kerala starting ₹9,999. Full code ownership; hosting separate.',
    featured: true,
    displayOrder: 7,
    status: 'published',
  },
  {
    slug: 'crm-automation',
    title: 'CRM & Business Automation',
    malayalamTitle: 'CRM & ബിസിനസ് ഓട്ടോമേഷൻ',
    tierTag: '04 // CRM & AUTOMATION',
    serviceType: 'discipline',
    startingPriceInr: 9999,
    priceLabel: 'Starting ₹9,999',
    deliveryDays: '1–3 Weeks',
    shortTagline:
      'Unified Lead CRMs, Meta Instant Form webhooks, Conversions API (CAPI) feedback & WhatsApp routing.',
    answerFirstSummary:
      'Malayali.exe builds custom CRM and lead automation systems starting at ₹9,999. Connect Instagram & Facebook Lead Ads directly via Meta Webhooks, track exact IST submission timestamps, score leads, automate Telegram/WhatsApp notifications, and send conversion events back via Meta CAPI.',
    body: `## Never Lose Another Instagram or Website Lead
Manual CSV exports from Meta Ads Manager cost deals—leads go cold within minutes if nobody replies. Our custom CRM pipelines capture every Meta Instant Form, website form, and estimator inquiry into one real-time inbox.

### What Gets Automated
- Instant HMAC-verified Meta webhook capture + historical form backfill
- Exact IST submission time & Speed-to-Lead response tracking
- Duplicate phone detection & 1-tap WhatsApp follow-up links
- Meta Conversions API (CAPI) sync when deals close`,
    whatWeBuild: [
      'Unified Meta Lead Ads + Website Lead CRM',
      'Real-time Telegram & WhatsApp lead alert bots',
      'Pipeline Kanban & SLA response trackers',
      'Meta Conversions API (CAPI) server-side event sync',
    ],
    features: [
      'Real-time Meta Graph API & Webhook integration',
      'AES-256 encrypted token & secret storage',
      'Exact IST submission timestamp & response SLA',
      'CSV export, internal notes & follow-up reminders',
    ],
    deliverables: [
      'Private Admin CRM dashboard',
      'Meta Lead Form mapping & webhook listener',
      'Notification & CAPI integration setup',
    ],
    technologies: ['Meta Graph API', 'Meta CAPI', 'Node.js', 'Express', 'MongoDB', 'Next.js'],
    idealFor: [
      'Businesses running Instagram & Facebook Lead Ads',
      'Real estate, clinics, education & auto dealers',
      'Freelancers & sales teams in Kerala & GCC',
    ],
    relatedProjectSlugs: ['malayali-crm-meta-automation-concept'],
    keywords: [
      'Meta lead CRM Kerala',
      'Instagram lead automation India',
      'custom CRM 9999 Kerala',
      'Meta Conversions API integration',
    ],
    faqs: [
      {
        question: 'Can I see the exact time someone submitted my Instagram Lead Form?',
        answer:
          'Yes. Both Meta created_time and server ingestion time are logged and displayed in IST alongside how fast your team responded.',
      },
      {
        question: 'Can I import leads generated before connecting the CRM?',
        answer:
          'Yes, our Meta Integration module includes a one-click Historical Backfill button for existing forms.',
      },
      {
        question: 'Does this require expensive third-party tools like Zapier?',
        answer:
          'No! Our Express webhook talks directly to Meta Graph API, saving ongoing monthly Zapier/Make subscription fees.',
      },
    ],
    metaTitle: 'CRM & Meta Lead Automation Systems Kerala (From ₹9,999) | Malayali.exe',
    metaDescription:
      'Custom CRM & Meta Lead Ads automation starting ₹9,999 in Kerala. Real-time Instagram/Facebook form sync, IST timestamps, WhatsApp routing & CAPI.',
    featured: true,
    displayOrder: 8,
    status: 'published',
  },
  {
    slug: 'seo-visibility',
    title: 'SEO, AEO & GEO',
    malayalamTitle: 'SEO, AEO & GEO വിസിബിലിറ്റി',
    tierTag: '05 // SEARCH & AI',
    serviceType: 'discipline',
    startingPriceInr: 2999,
    priceLabel: 'Included in Business.exe (₹2,999+)',
    deliveryDays: '3–6 Days Setup',
    shortTagline:
      'Technical Google SEO, Answer Engine Optimization (AEO) & Generative Engine Optimization (GEO /llms.txt).',
    answerFirstSummary:
      'Malayali.exe engineers websites for all three discovery layers: traditional Google SEO, Answer Engine Optimization (featured snippets & AI Overviews), and Generative Engine Optimization (/llms.txt & structured citations for ChatGPT and Perplexity). Included with Business.exe builds starting at ₹2,999.',
    body: `## Built to Be Found by Both Google and AI Assistants
Keywords alone are no longer enough. Buyers across Kerala increasingly ask Google AI Overviews, ChatGPT, and Perplexity before choosing a business.

### Our 3-Layer Visibility Architecture
1. **Technical SEO:** Next.js SSR HTML, sub-1.5s Core Web Vitals, clean canonicals, dynamic \`sitemap.xml\`, 301 redirect controls, and 14-district local landing pages.
2. **AEO (Answer Engine Optimization):** 40–60 word direct summary blocks paired with \`LocalBusiness\`, \`Service\`, \`FAQPage\`, and \`BreadcrumbList\` JSON-LD schema graphs.
3. **GEO (Generative Engine Optimization):** Live \`/llms.txt\` & \`/llms-full.txt\` endpoints, crawler rules welcoming AI search bots, and structured comparison data.`,
    whatWeBuild: [
      'Programmatic Kerala district & service SEO matrices',
      'Full JSON-LD @graph structured data pipelines',
      'Dynamic /llms.txt & /llms-full.txt AI feeds',
      'Real-time CMS SEO/AEO readiness auditing',
    ],
    features: [
      'Server-side rendering for instant crawlability',
      'Automated XML sitemaps & canonical tags',
      'FAQPage, Service, Organization & Article schemas',
      'Built-in CMS SEO score & thin-content checks',
    ],
    deliverables: [
      'Search-engineered Next.js architecture',
      'Structured schema & /llms.txt implementation',
      'Search Console & sitemap configuration',
    ],
    technologies: ['Next.js SSR', 'JSON-LD Schema', 'llms.txt', 'Core Web Vitals'],
    idealFor: [
      'Local Kerala service providers competing city-wide',
      'Clinics, hospitality & educational institutes',
      'D2C brands wanting AI assistant recommendations',
    ],
    relatedProjectSlugs: ['thrissur-dental-care-concept', 'kochi-bean-co-cafe-concept'],
    keywords: [
      'SEO Kerala business',
      'AEO GEO optimization Kerala',
      'llms.txt Next.js developer',
      'rank Kerala business on ChatGPT',
    ],
    faqs: [
      {
        question: 'What is the difference between SEO, AEO, and GEO?',
        answer:
          'SEO ranks your pages in standard Google search; AEO formats concise answers and schema for featured snippets and AI Overviews; GEO ensures AI engines like ChatGPT and Perplexity can parse and cite your verified business info.',
      },
      {
        question: 'Does technical SEO guarantee #1 rank overnight?',
        answer:
          'No honest developer guarantees instant #1 rank—clean technical SEO/GEO puts your foundation ahead of bloated competitors, while pairing it with Google Business Profile reviews drives sustained local rankings.',
      },
    ],
    metaTitle: 'SEO, AEO & GEO Web Engineering in Kerala | Malayali.exe',
    metaDescription:
      'Technical Google SEO, Answer Engine Optimization (JSON-LD AEO), and Generative Engine Optimization (/llms.txt GEO) built into Next.js sites in Kerala.',
    featured: true,
    displayOrder: 9,
    status: 'published',
  },
  {
    slug: 'ui-ux-design',
    title: 'UI/UX Design',
    malayalamTitle: 'UI/UX ഡിസൈൻ & പ്രോട്ടോടൈപ്പിംഗ്',
    tierTag: '06 // UI/UX DESIGN',
    serviceType: 'discipline',
    startingPriceInr: 1499,
    priceLabel: 'Starting ₹1,499',
    deliveryDays: '2–5 Days',
    shortTagline:
      'Editorial, mobile-first interface design systems, interactive prototypes, and conversion-focused product UX.',
    answerFirstSummary:
      'Malayali.exe offers bespoke UI/UX design and interactive prototyping starting at ₹1,499. We craft minimal, high-contrast digital interfaces with refined typography, clear Malayalam/English hierarchy, and purposeful micro-interactions—avoiding generic AI-looking SaaS clutter.',
    body: `## Design That Earns Trust Before a Single Word Is Read
Customers decide whether your business feels credible within 3 seconds of opening your link. We design sharp, editorial layouts with deliberate typography, clean grid discipline, and effortless mobile ergonomics.

### Our Design Principles
- Zero generic AI clutter, sparkle pills, or noisy gradients
- WCAG AA contrast & thumb-friendly mobile navigation (375px+)
- Interactive prototypes so you test the flow before full development`,
    whatWeBuild: [
      'Website & landing page UI systems',
      'Web app & SaaS dashboard interfaces',
      'Mobile-first e-commerce product & checkout UX',
      'Design systems with reusable Tailwind/React tokens',
    ],
    features: [
      'Custom typography & brand color architecture',
      'Desktop (1440px) & Mobile (390px) responsive specs',
      'Interactive tab, filter & motion choreography specs',
      'Strict accessibility & contrast verification',
    ],
    deliverables: [
      'Interactive UI prototype / coded design system',
      'Responsive component library in Tailwind/Next.js',
      'Motion & micro-interaction guidelines',
    ],
    technologies: ['Figma', 'Tailwind CSS', 'Framer Motion', 'GSAP', 'Design Tokens'],
    idealFor: [
      'Founders upgrading outdated brand websites',
      'Startups validating product UX before scaling',
      'Businesses wanting a benchmark local presence',
    ],
    relatedProjectSlugs: ['thrissur-dental-care-concept', 'kochi-bean-co-cafe-concept'],
    keywords: [
      'UI UX designer Kerala',
      'freelance web designer Kochi',
      'mobile first UX Kerala',
      'minimal editorial web design India',
    ],
    faqs: [
      {
        question: 'Can I hire Malayali.exe just for UI/UX design or redesign?',
        answer:
          'Yes! Starting at ₹1,499, we can design a complete landing page or full product UI system ready for development.',
      },
      {
        question: 'Do you design mobile layouts first?',
        answer:
          'Yes. Since most Kerala visitors browse via Instagram links and mobile Google Search, every layout is verified on 375px–430px viewports first.',
      },
    ],
    metaTitle: 'UI/UX Design & Digital Prototyping Kerala (From ₹1,499) | Malayali.exe',
    metaDescription:
      'Editorial UI/UX design, mobile-first web systems, and interactive prototypes in Kerala starting ₹1,499 by Malayali.exe.',
    featured: true,
    displayOrder: 10,
    status: 'published',
  },
];

const KERALA_DISTRICTS_SEED = [
  {
    slug: 'kochi',
    city: 'Kochi',
    district: 'Ernakulam',
    malayalamName: 'കൊച്ചി / എറണാകുളം',
    industryNote:
      'Infopark startups, Edappally retail showrooms, Panampilly Nagar boutiques, marine logistics, and Kakkanad B2B firms',
    hubs: ['Infopark Kakkanad', 'Edappally', 'MG Road', 'Aluva', 'Angamaly'],
  },
  {
    slug: 'trivandrum',
    city: 'Thiruvananthapuram',
    district: 'Thiruvananthapuram',
    malayalamName: 'തിരുവനന്തപുരം',
    industryNote:
      'Technopark IT ventures, specialty hospitals, Kovalam tourism resorts, educational coaching academies, and consultants',
    hubs: ['Technopark', 'Kazhakkoottam', 'Pattom', 'Kowdiar', 'Neyyattinkara'],
  },
  {
    slug: 'kozhikode',
    city: 'Kozhikode',
    district: 'Kozhikode',
    malayalamName: 'കോഴിക്കോട്',
    industryNote:
      'Malabar F&B chains, Gulf-NRI retail brands, Hilite City showrooms, healthcare clinics, and wholesale traders',
    hubs: ['Hilite City', 'Mavoor Road', 'Nadakkavu', 'Koyilandy', 'Vadakara'],
  },
  {
    slug: 'thrissur',
    city: 'Thrissur',
    district: 'Thrissur',
    malayalamName: 'തൃശ്ശൂർ',
    industryNote:
      'Gold & jewelry showrooms, Ayurvedic wellness centers, textile wholesalers, finance firms, and dental clinics',
    hubs: ['Swaraj Round', 'Guruvayur', 'Irinjalakuda', 'Chalakudy', 'Kunnamkulam'],
  },
  {
    slug: 'kannur',
    city: 'Kannur',
    district: 'Kannur',
    malayalamName: 'കണ്ണൂർ',
    industryNote:
      'Handloom & apparel exporters, D2C fashion brands, travel agencies, bakeries, and coastal homestays',
    hubs: ['Thalassery', 'Payyanur', 'Taliparamba', 'Mattannur'],
  },
  {
    slug: 'kollam',
    city: 'Kollam',
    district: 'Kollam',
    malayalamName: 'കൊല്ലം',
    industryNote:
      'Cashew exporters, Ashtamudi lakeside resorts, maritime suppliers, coaching institutes, and local retailers',
    hubs: ['Chinnakada', 'Karunagappally', 'Kottarakkara', 'Punalur'],
  },
  {
    slug: 'palakkad',
    city: 'Palakkad',
    district: 'Palakkad',
    malayalamName: 'പാലക്കാട്',
    industryNote:
      'Agro-processing units, industrial suppliers, engineering colleges, Ayurvedic retreats, and real estate developers',
    hubs: ['Kanjikode', 'Ottapalam', 'Pattambi', 'Mannarkkad'],
  },
  {
    slug: 'malappuram',
    city: 'Malappuram',
    district: 'Malappuram',
    malayalamName: 'മലപ്പുറം',
    industryNote:
      'Gulf-funded retail empires, automotive workshops, super-specialty clinics, hypermarkets, and wedding studios',
    hubs: ['Manjeri', 'Perinthalmanna', 'Tirur', 'Kottakkal', 'Edappal'],
  },
  {
    slug: 'alappuzha',
    city: 'Alappuzha',
    district: 'Alappuzha',
    malayalamName: 'ആലപ്പുഴ',
    industryNote:
      'Houseboat operators, backwater resorts, coir & spice exporters, and direct-booking tourism brands',
    hubs: ['Punnamada', 'Cherthala', 'Kayamkulam', 'Mavelikara'],
  },
  {
    slug: 'kottayam',
    city: 'Kottayam',
    district: 'Kottayam',
    malayalamName: 'കോട്ടയം',
    industryNote:
      'Rubber & plantation traders, publishing houses, NRI builders, medical clinics, and Kumarakom hospitality',
    hubs: ['Pala', 'Changanassery', 'Kumarakom', 'Ettumanoor'],
  },
  {
    slug: 'idukki',
    city: 'Idukki',
    district: 'Idukki',
    malayalamName: 'ഇടുക്കി',
    industryNote:
      'Munnar & Thekkady resorts, cardamom/spice D2C sellers, trekking eco-camps, and homestay owners',
    hubs: ['Munnar', 'Thodupuzha', 'Kattappana', 'Kumily'],
  },
  {
    slug: 'pathanamthitta',
    city: 'Pathanamthitta',
    district: 'Pathanamthitta',
    malayalamName: 'പത്തനംതിട്ട',
    industryNote:
      'NRI healthcare families, event planners, educational consultancies, and regional builders',
    hubs: ['Thiruvalla', 'Adoor', 'Pandalam', 'Ranni'],
  },
  {
    slug: 'kasaragod',
    city: 'Kasaragod',
    district: 'Kasaragod',
    malayalamName: 'കാസർഗോഡ്',
    industryNote:
      'Bekal beach hospitality, cross-border coastal trade, boutique retail, and multi-lingual service firms',
    hubs: ['Kanhangad', 'Bekal', 'Nileshwar', 'Uppala'],
  },
  {
    slug: 'wayanad',
    city: 'Wayanad',
    district: 'Wayanad',
    malayalamName: 'വയനാട്',
    industryNote:
      'Treehouse & plantation resorts, coffee & honey D2C brands, adventure tourism, and organic farms',
    hubs: ['Kalpetta', 'Sulthan Bathery', 'Mananthavady', 'Vythiri'],
  },
];

// HONEST CONCEPT SHOWCASES (Explicitly flagged projectKind: 'concept' — no fabricated clients or fake metrics)
const CONCEPT_PROJECTS_SEED = [
  {
    slug: 'kochi-bean-co-cafe-concept',
    title: 'Kochi Bean Co. — Specialty Cafe & Table Flow Concept',
    clientName: 'Studio Showcase',
    district: 'Kochi, Ernakulam',
    industry: 'Hospitality & Cafes',
    category: 'Websites',
    projectKind: 'concept',
    tierTag: 'Starter.exe',
    summary:
      'Editorial hospitality web concept designed for specialty Kerala cafes needing instant menu browsing, Google Maps directions, and WhatsApp table reservations.',
    heroImage: '/images/concept-cafe.jpg',
    desktopPreviewImage: '/images/concept-cafe.jpg',
    mobilePreviewImage: '/images/concept-cafe.jpg',
    objectives: [
      'Showcase daily roast menus clearly on mobile 4G connections',
      'Enable two-tap WhatsApp table booking without third-party commission apps',
      'Anchor Fort Kochi / Panampilly Nagar local search visibility',
    ],
    challenge:
      'Independent cafes often rely solely on Instagram Stories for menus and timings, causing tourists and local office-goers to drop off when searching Google Maps.',
    designApproach:
      'High-contrast dark teak and warm cream visual framing paired with crisp Plus Jakarta Sans headings, scannable menu cards, and an uncluttered sticky reservation bar.',
    developmentApproach:
      'Static Next.js App Router layout with WebP image optimization, Restaurant JSON-LD schema, and zero-latency WhatsApp deep-linking.',
    solution:
      'A fast, mobile-first digital storefront blueprint ready to launch in 1–3 days under the Starter.exe architecture.',
    outcomeMetric: '1–3 Day Launch Blueprint',
    actualOutcomes: [],
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Restaurant Schema', 'WhatsApp Flow'],
    accentLabel: 'Concept Showcase',
    featured: true,
    status: 'published',
  },
  {
    slug: 'thrissur-dental-care-concept',
    title: 'Arogyam Dental — Clinic UX & Appointment Concept',
    clientName: 'Studio Showcase',
    district: 'Thrissur',
    industry: 'Healthcare & Clinics',
    category: 'UI/UX',
    projectKind: 'concept',
    tierTag: 'Business.exe',
    summary:
      'Calm architectural healthcare UI/UX concept helping dental and specialty clinics organize doctor schedules, treatment FAQs, and patient slot inquiries.',
    heroImage: '/images/concept-clinic.jpg',
    desktopPreviewImage: '/images/concept-clinic.jpg',
    mobilePreviewImage: '/images/concept-clinic.jpg',
    objectives: [
      'Replace confusing phone-only inquiry flows with clear treatment pages',
      'Build trust through calm, high-legibility typography and clean spacing',
      'Structure MedicalClinic and FAQPage JSON-LD schema for Thrissur search queries',
    ],
    challenge:
      'Patients searching for dental treatments frequently encounter broken PDF timetables or cluttered aggregator portals instead of direct clinic clarity.',
    designApproach:
      'Warm off-white editorial palette (#FAFBF8) with Deep Forest Olive (#486606) clarity cues, clean doctor cards, and accessible accordion FAQs.',
    developmentApproach:
      'Dynamic Next.js + Express CMS template allowing clinic staff to adjust consulting hours and service descriptions without developer intervention.',
    solution:
      'A reusable healthcare web & UX system demonstrating how local Kerala clinics can own their patient acquisition funnel.',
    outcomeMetric: 'Clinic UX & Booking Flow',
    actualOutcomes: [],
    techStack: ['Next.js', 'Framer Motion', 'Express CMS', 'MedicalClinic Schema'],
    accentLabel: 'Concept Showcase',
    featured: true,
    status: 'published',
  },
  {
    slug: 'alappuzha-backwater-resort-concept',
    title: 'Backwater Breeze — Direct Resort & Houseboat Concept',
    clientName: 'Studio Showcase',
    district: 'Alappuzha',
    industry: 'Hospitality & Tourism',
    category: 'Websites',
    projectKind: 'concept',
    tierTag: 'Business.exe',
    summary:
      'Visual-led hospitality concept engineered for Kerala houseboat operators and lakeside resorts looking to attract direct bookings alongside OTAs.',
    heroImage: '/images/concept-resort.jpg',
    desktopPreviewImage: '/images/concept-resort.jpg',
    mobilePreviewImage: '/images/concept-resort.jpg',
    objectives: [
      'Present high-resolution boat & suite galleries without slowing mobile load speeds',
      'Structure transparent seasonal tariff comparison blocks (Day Cruise vs Overnight)',
      'Connect direct WhatsApp and inquiry CRM tracking for international & domestic guests',
    ],
    challenge:
      'Tourism operators in Alappuzha and Kumarakom lose substantial margins to third-party OTAs when travelers cannot easily verify cruise itineraries on a direct site.',
    designApproach:
      'Full-bleed golden-hour photography balanced with disciplined Swiss pricing tables, clear itinerary timelines, and sticky mobile inquiry triggers.',
    developmentApproach:
      'Next.js ISR pages with LodgingBusiness schema, multi-currency clarity, and direct lead storage inside the Malayali.exe CRM.',
    solution:
      'A direct-booking hospitality blueprint designed for Alappuzha, Wayanad, and Munnar property owners.',
    outcomeMetric: 'Direct Hospitality Booking',
    actualOutcomes: [],
    techStack: ['Next.js', 'Tailwind CSS', 'LodgingBusiness Schema', 'Lead CRM'],
    accentLabel: 'Concept Showcase',
    featured: true,
    status: 'published',
  },
  {
    slug: 'malabar-spice-d2c-concept',
    title: 'Malabar Spice Pantry — D2C Storefront & UPI Concept',
    clientName: 'Studio Showcase',
    district: 'Kozhikode',
    industry: 'Food & D2C Retail',
    category: 'E-commerce',
    projectKind: 'concept',
    tierTag: 'Commerce.exe',
    summary:
      'Direct-to-consumer e-commerce concept for Kerala organic spice, coffee, and condiment brands featuring weight variants and streamlined UPI checkout.',
    heroImage: '/images/concept-spice.jpg',
    desktopPreviewImage: '/images/concept-spice.jpg',
    mobilePreviewImage: '/images/concept-spice.jpg',
    objectives: [
      'Display 100g / 250g / 500g pack variants cleanly in a fast mobile catalog',
      'Streamline Razorpay UPI & Cash-on-Delivery checkout in minimal steps',
      'Include Product JSON-LD markup for organic Google & AI shopping discovery',
    ],
    challenge:
      'Regional spice and artisanal food brands managing orders manually in Instagram DMs struggle with missed messages and repeated pricing questions.',
    designApproach:
      'Rich basalt-stone product framing contrasted against crisp #FAFBF8 catalog cards, clear weight toggles, and uncluttered cart summaries.',
    developmentApproach:
      'Next.js storefront paired with Express/MongoDB inventory models, Razorpay order verification webhooks, and WhatsApp order summaries.',
    solution:
      'A commission-free D2C commerce architecture starting under the Commerce.exe package.',
    outcomeMetric: 'Zero-Commission D2C Store',
    actualOutcomes: [],
    techStack: ['Next.js', 'MongoDB', 'Express.js', 'Razorpay UPI', 'Product Schema'],
    accentLabel: 'Concept Showcase',
    featured: true,
    status: 'published',
  },
  {
    slug: 'malayali-crm-meta-automation-concept',
    title: 'Malayali.exe CRM — Meta Lead Ads & Operations Platform',
    clientName: 'Internal Studio Flagship',
    district: 'Kerala-wide',
    industry: 'Software & Lead Automation',
    category: 'Software',
    projectKind: 'concept',
    tierTag: 'Software.exe',
    summary:
      'Full-stack MERN + Next.js operational CRM and Headless CMS engineered internally—capturing Meta Instant Form leads via HMAC webhooks with IST SLA tracking.',
    heroImage: '/images/concept-crm.jpg',
    desktopPreviewImage: '/images/concept-crm.jpg',
    mobilePreviewImage: '/images/concept-crm.jpg',
    objectives: [
      'Unify Meta Instagram/Facebook Instant Form leads and website inquiries in one inbox',
      'Record exact IST submission timestamps and Speed-to-Lead response minutes',
      'Provide full CMS editing across services, Kerala districts & local SEO',
    ],
    challenge:
      'Small teams running Meta Ads lose high-intent prospects when leads remain trapped inside Ads Manager CSV downloads without instant alerts.',
    designApproach:
      'Obsidian navigation rail paired with a distraction-free white table/Kanban workspace, high-contrast status tags, and slide-over lead drawers.',
    developmentApproach:
      'Express MVC backend with AES-256 encrypted Meta tokens, X-Hub-Signature-256 webhook verification, Conversions API dispatch, and Mongoose schemas.',
    solution:
      'This exact production system powers Malayali.exe and serves as our live reference build for custom CRM clients.',
    outcomeMetric: 'Live Internal System • MERN MVC Architecture',
    actualOutcomes: [
      'Real-time Meta leadgen webhook + historical form backfill',
      'AES-256-GCM encrypted token persistence',
      'Automated 14-district SEO CMS synchronization',
    ],
    techStack: ['Next.js', 'Express MVC', 'MongoDB', 'Meta Graph API', 'Meta CAPI'],
    accentLabel: 'Live Reference Build',
    featured: true,
    status: 'published',
  },
];

// ALL 6 REQUESTED KNOWLEDGE HUB ARTICLES
const BLOG_POSTS_SEED = [
  {
    slug: 'website-development-cost-kerala',
    title: 'Website Development Cost in Kerala (2026 Honest Breakdown)',
    category: 'Pricing & Strategy',
    coverImage: '/images/studio-desk.jpg',
    readingTimeMinutes: 5,
    answerFirstSummary:
      'In Kerala in 2026, freelance static and starter websites start at ₹999 (1–3 days), dynamic CMS business websites with SEO start at ₹2,999, e-commerce stores start at ₹4,999, and custom MERN software or CRM systems start at ₹9,999. Hosting and domain registration are separate.',
    body: `## Breaking Down Real Website Pricing in Kerala
When comparing quotes across Kochi, Calicut, or Thrissur, prices swing wildly from ₹999 to ₹50,000+ because agencies bundle office overhead and hosting markups into opaque packages.

### 1. Static & Starter Websites (From ₹999)
Best for local businesses moving off Instagram-only links. Covers clean responsive pages (Home, Services, Gallery, Contact, Google Map, WhatsApp CTA) shipped in 1–3 days.

### 2. Dynamic Business Website + SEO & CMS (From ₹2,999)
Includes a custom Admin CMS, multi-page Next.js architecture, JSON-LD structured data, and local Kerala search targeting.

### 3. E-Commerce Store (From ₹4,999) & Custom Software / CRM (From ₹9,999)
Covers product catalogs with UPI/Razorpay checkout from ₹4,999, and bespoke MERN CRMs, booking engines, or Meta Lead syncing from ₹9,999.

### Why Keep Hosting & Domain Separate?
Separating hosting and domain costs ensures your .in / .com domain stays in your legal ownership at standard registrar renewal pricing.`,
    keywords: [
      'website development cost in Kerala',
      '999 website Kerala',
      '2999 business website Kerala',
      '4999 ecommerce website Kerala',
    ],
    faqs: [
      {
        question: 'Are hosting and domain included in ₹999 or ₹2,999?',
        answer:
          'No. Hosting and domain registration (.in / .com) are separate so you retain direct ownership and pay actual provider renewal rates.',
      },
      {
        question: 'Why are Next.js sites better than cheap WordPress themes?',
        answer:
          'Next.js renders clean HTML on the server, loads faster on Kerala mobile data, and eliminates WordPress plugin security vulnerabilities.',
      },
      {
        question: 'How long does a business website take to go live?',
        answer: 'Static sites ship in 1–3 days; full CMS business sites take 3–6 working days.',
      },
    ],
    metaTitle: 'Website Development Cost in Kerala 2026 (₹999 to Custom CRM) | Malayali.exe',
    metaDescription:
      'Transparent breakdown of website development cost in Kerala: ₹999 static sites, ₹2,999 business websites, ₹4,999 e-commerce & ₹9,999 custom software.',
    status: 'published',
  },
  {
    slug: 'business-website-vs-landing-page',
    title: 'Business Website vs Landing Page: Which Does Your Kerala Business Need?',
    category: 'Strategy',
    coverImage: '/images/concept-cafe.jpg',
    readingTimeMinutes: 4,
    answerFirstSummary:
      'Choose a single-page landing site (from ₹999) if you run Instagram or Meta ads for one clear offer and need fast launch within 1–3 days. Choose a multi-page business website (from ₹2,999) if you want long-term Google SEO rankings across multiple services and Kerala cities.',
    body: `## Single Focus vs Multi-Intent Search
Both formats convert—when matched to the right traffic source.

### When a Landing Page Wins (₹999 Starter.exe)
- You are running Instagram Reels ads or Google Ads to one clear offer
- You want a clean link-in-bio destination with instant WhatsApp inquiry
- Speed to launch (1–3 days) matters most

### When a Multi-Page Business Website Wins (₹2,999 Business.exe)
- Customers search Google for different treatments, rooms, or products separately
- You want dedicated district pages (e.g., Kochi, Thrissur, Calicut)
- You plan to publish guides and manage content via CMS`,
    keywords: [
      'business website vs landing page',
      'landing page cost Kerala',
      'multi page SEO website Kerala',
    ],
    faqs: [
      {
        question: 'Can I start with a ₹999 landing page and expand later?',
        answer:
          'Yes! Modular Next.js components allow you to upgrade cleanly to a multi-page Business Website without discarding your existing design.',
      },
      {
        question: 'Which ranks better organically on Google?',
        answer:
          'Multi-page business websites rank significantly broader because each service and district gets dedicated semantic headings, URLs, and schema.',
      },
      {
        question: 'Do both include WhatsApp integration?',
        answer: 'Yes, both include mobile-friendly WhatsApp inquiry links.',
      },
    ],
    metaTitle: 'Business Website vs Landing Page for Kerala Businesses | Malayali.exe',
    metaDescription:
      'Compare a ₹999 landing page vs a ₹2,999 multi-page business website for Meta Ads, Google SEO, and fast Kerala conversions.',
    status: 'published',
  },
  {
    slug: 'how-to-rank-kerala-business-google',
    title: 'How to Rank a Kerala Business on Google Search & Maps',
    category: 'SEO • AEO • GEO',
    coverImage: '/images/concept-clinic.jpg',
    readingTimeMinutes: 6,
    answerFirstSummary:
      'To rank a Kerala business on Google Search and Maps, combine a verified Google Business Profile (with local reviews and district categories), a sub-1.5s mobile-first Next.js website, unique city/service pages, and valid LocalBusiness + FAQPage JSON-LD schema.',
    body: `## Winning Local Search Across Kerala
Ranking locally in Kochi, Kozhikode, or Thrissur requires aligning your website code with real-world local signals.

### 1. Fast Mobile Architecture
Google evaluates Core Web Vitals on mobile connections first. Server-rendered Next.js pages consistently outperform bloated themes.

### 2. Unique Local Service Pages (No Spam Clones)
Instead of repeating identical text for 14 districts, highlight real local industries, nearby commercial hubs, and district-specific FAQs.

### 3. Pair On-Site Schema with Google Business Profile
Match your exact business name, WhatsApp/phone number, district address, and website URL between your JSON-LD schema and your Google Business listing.`,
    keywords: [
      'rank Kerala business on Google',
      'local SEO Kerala',
      'Google Business Profile Kerala',
    ],
    faqs: [
      {
        question: 'How long does local SEO in Kerala take to show results?',
        answer:
          'Low-to-medium competition city queries and Google Map visibility often improve within 3–8 weeks when paired with steady client reviews.',
      },
      {
        question: 'Should I include Malayalam keywords on my website?',
        answer:
          'Yes, adding natural Malayalam titles or district names alongside English helps capture vernacular voice and mobile searches.',
      },
      {
        question: 'Does site speed really affect Google rank in Kerala?',
        answer:
          'Yes. Fast LCP under 1.5 seconds lowers bounce rates on mobile networks and directly supports ranking signals.',
      },
    ],
    metaTitle: 'How to Rank a Kerala Business on Google Search & Maps | Malayali.exe',
    metaDescription:
      'Practical local SEO playbook for Kerala businesses: Google Business Profile alignment, Core Web Vitals, district pages & JSON-LD schema.',
    status: 'published',
  },
  {
    slug: 'how-ai-search-chatgpt-discover-businesses',
    title: 'How AI Search and ChatGPT Discover Businesses (AEO & GEO Guide)',
    category: 'SEO • AEO • GEO',
    coverImage: '/images/concept-crm.jpg',
    readingTimeMinutes: 5,
    answerFirstSummary:
      'AI engines like ChatGPT, Google AI Overviews, and Perplexity discover and recommend businesses by crawling clean HTML, reading /llms.txt feeds, parsing structured JSON-LD schema, and cross-verifying consistent business facts across Instagram, Google Maps, and trusted websites.',
    body: `## From Search Engines to Answer Engines
Customers increasingly ask AI assistants: *"Who builds affordable websites in Kerala?"* or *"Best dental clinic in Thrissur."*

### How to Make Your Business Readable to AI (GEO & AEO)
1. **Publish an \`/llms.txt\` Endpoint:** Give AI crawlers a clean, factual Markdown index of your services, prices, and locations.
2. **Allow AI Crawlers in \`robots.txt\`:** Explicitly welcome \`GPTBot\`, \`OAI-SearchBot\`, \`Google-Extended\`, \`PerplexityBot\`, and \`ClaudeBot\`.
3. **Write Answer-First Summaries:** Open pages with a clear 40–60 word factual paragraph plus structured FAQ schema and comparison tables.`,
    keywords: [
      'how ChatGPT discovers businesses',
      'GEO optimization Kerala',
      'llms.txt SEO guide',
      'AEO optimization India',
    ],
    faqs: [
      {
        question: 'What is /llms.txt and why does it matter?',
        answer:
          '/llms.txt is a structured Markdown summary at the root of your website that helps AI crawlers extract accurate pricing, service scope, and contact details without parsing complex HTML.',
      },
      {
        question: 'Does Malayali.exe include AEO and GEO setup automatically?',
        answer:
          'Yes, our Business.exe (₹2,999+) and custom builds include JSON-LD @graph schemas and dynamic /llms.txt generation.',
      },
      {
        question: 'Are third-party profiles still important for AI recommendations?',
        answer:
          'Yes. AI assistants cross-check your website against Instagram, Google Business Profile, GitHub, and local directories via schema sameAs links.',
      },
    ],
    metaTitle: 'How AI Search & ChatGPT Discover Businesses (AEO & GEO) | Malayali.exe',
    metaDescription:
      'Learn how ChatGPT, Google AI Overviews, and Perplexity select local businesses to recommend using AEO, /llms.txt, JSON-LD & entity consistency.',
    status: 'published',
  },
  {
    slug: 'ecommerce-development-india',
    title: 'E-commerce Development in India: Launching a Fast Store Without Heavy Fees',
    category: 'E-commerce',
    coverImage: '/images/concept-spice.jpg',
    readingTimeMinutes: 5,
    answerFirstSummary:
      'In India, small D2C brands can launch a custom Next.js + MERN e-commerce storefront starting at ₹4,999 instead of paying recurring monthly SaaS fees or 20% marketplace commissions. Key essentials include 2-tap UPI checkout (GPay/PhonePe), COD support, and WhatsApp order confirmation.',
    body: `## Owning Your Storefront in the Indian Market
Marketplace platforms give initial reach, but high commissions, ad-spend wars, and zero customer ownership make repeat profitability hard for regional Kerala brands.

### Must-Haves for High Conversion in India
- **UPI Intent First:** Smooth GPay, PhonePe, and Paytm checkout via Razorpay or Cashfree.
- **Weight & Pack Variants:** Easy selection for food, spices, apparel, and gift bundles.
- **Lightweight Mobile Speed:** Fast image delivery so rural and 4G buyers never abandon carts.`,
    keywords: [
      'ecommerce development India',
      'low cost online store Kerala',
      'UPI ecommerce website',
      'D2C website India',
    ],
    faqs: [
      {
        question: 'What payment methods work best for Kerala online buyers?',
        answer:
          'UPI apps (Google Pay and PhonePe) lead online prepayments, while optional Cash on Delivery boosts first-time buyer confidence.',
      },
      {
        question: 'How much does an entry e-commerce store cost with Malayali.exe?',
        answer: 'Our Commerce.exe storefront starts at ₹4,999 (hosting and domain separate).',
      },
      {
        question: 'Do I pay any monthly platform commission to Malayali.exe?',
        answer: 'Zero commission—only standard ~2% payment gateway processing applies.',
      },
    ],
    metaTitle: 'E-commerce Development in India & Kerala (From ₹4,999) | Malayali.exe',
    metaDescription:
      'Practical guide to launching a fast Indian D2C e-commerce store with UPI checkout, COD & zero commissions starting ₹4,999.',
    status: 'published',
  },
  {
    slug: 'why-businesses-need-custom-crm-software',
    title: 'Why Growing Businesses Need Custom CRM Software Instead of Spreadsheets',
    category: 'Software & CRM',
    coverImage: '/images/concept-crm.jpg',
    readingTimeMinutes: 5,
    answerFirstSummary:
      'Growing Kerala businesses need custom CRM software when Meta Lead Ads, website forms, and WhatsApp inquiries get lost in spreadsheets or slow manual CSV downloads. Starting at ₹9,999, a tailored MERN CRM logs exact IST submission times, prevents duplicates, and speeds up replies.',
    body: `## The Hidden Cost of Slow Lead Follow-Up
If you spend money on Instagram Reels ads or Google Search ads, every lead that waits 2 hours for a manual reply loses huge conversion odds.

### Signs You Outgrew Spreadsheets
1. You manually download CSV files from Meta Ads Manager
2. Multiple team members forget who already called a prospect
3. You cannot tell which ad creative generated paying clients vs tire-kickers

### Custom CRM Starting ₹9,999
Instead of paying steep per-user dollar subscriptions every month, own a lightweight Next.js + Express + MongoDB CRM built around your exact pipeline.`,
    keywords: [
      'why businesses need custom CRM',
      'Meta lead CRM Kerala',
      'custom CRM software 9999 India',
      'spreadsheet vs CRM',
    ],
    faqs: [
      {
        question: 'What is Speed-to-Lead and why track submission timestamps?',
        answer:
          'Tracking exact IST submission time vs first reply time shows how fast your team responds—contacting Meta leads within 10 minutes dramatically improves closing rates.',
      },
      {
        question: 'Can a custom CRM integrate directly with Meta Instant Forms?',
        answer:
          'Yes, via official Meta Webhooks and Graph API hydration without paying third-party automation fees.',
      },
      {
        question: 'How much does a custom starter CRM cost?',
        answer: 'Our Software.exe builds start at ₹9,999 (hosting and domain separate).',
      },
    ],
    metaTitle: 'Why Businesses Need Custom CRM Software (From ₹9,999) | Malayali.exe',
    metaDescription:
      'Discover how custom MERN CRM software captures Meta Lead Ads in real time, tracks IST submission timestamps & stops lead leakage starting ₹9,999.',
    status: 'published',
  },
];

export async function ensureSeeded(forceRefreshContent = false): Promise<void> {
  if (forceRefreshContent) {
    await Promise.all([
      SiteSettings.deleteMany({}),
      EstimatorConfig.deleteMany({}),
      ProcessStep.deleteMany({}),
      ServicePage.deleteMany({}),
      LocationPage.deleteMany({}),
      Project.deleteMany({}),
      BlogPost.deleteMany({}),
    ]);
    console.log('[Seed] Refreshed CMS pricing, estimator, concept projects, services & guides');
  }

  // 1. Default Admin User
  const adminCount = await AdminUser.countDocuments();
  if (adminCount === 0) {
    const passwordHash = await bcrypt.hash(env.adminPassword, 10);
    await AdminUser.create({
      name: 'Malayali.exe Admin',
      email: env.adminEmail.toLowerCase(),
      passwordHash,
      role: 'owner',
    });
    console.log(`[Seed] Created Admin User (${env.adminEmail})`);
  }

  // 2. Honest SiteSettings + Dynamic Hero Showcases
  const settingsCount = await SiteSettings.countDocuments();
  if (settingsCount === 0) {
    await SiteSettings.create({
      sameAsLinks: [
        'https://www.instagram.com/malayali.exe/',
        'https://github.com/malayaliexe',
      ],
      heroShowcases: [
        {
          id: 'cafe',
          tabLabel: 'Cafe • Kochi',
          brandName: 'Kochi Bean Co.',
          domain: 'kochibeanco.in',
          navItems: ['Menu', 'Roasts', 'Visit'],
          location: 'Panampilly Nagar, Kochi',
          headline: 'A Kochi café with local flavour.',
          sub: 'Specialty roasts, daily menu showcase & direct WhatsApp table bookings.',
          cta: 'Book a Table',
          image: '/images/concept-cafe.jpg',
          slug: 'kochi-bean-co-cafe-concept',
          tier: 'Starter.exe • ₹999',
          chips: ['Filter Coffee & Brews', 'Open 8am–10pm', 'Google Map Pin'],
        },
        {
          id: 'clinic',
          tabLabel: 'Clinic • Thrissur',
          brandName: 'Arogyam Dental',
          domain: 'arogyamdental.in',
          navItems: ['Treatments', 'Doctors', 'Book'],
          location: 'Swaraj Round, Thrissur',
          headline: 'Calm care. Clear bookings.',
          sub: 'Doctor schedules, treatment FAQs & patient slot requests without phone confusion.',
          cta: 'Request Slot',
          image: '/images/concept-clinic.jpg',
          slug: 'thrissur-dental-care-concept',
          tier: 'Business.exe • ₹2,999',
          chips: ['Doctor Timings', 'Treatment Guides', 'Thrissur Local SEO'],
        },
        {
          id: 'resort',
          tabLabel: 'Resort • Alappuzha',
          brandName: 'Backwater Breeze',
          domain: 'backwaterbreeze.in',
          navItems: ['Suites', 'Houseboats', 'Reserve'],
          location: 'Punnamada, Alappuzha',
          headline: 'Still waters, direct stays.',
          sub: 'Houseboat cruise packages & instant guest inquiry funnel with zero OTA fees.',
          cta: 'Check Dates',
          image: '/images/concept-resort.jpg',
          slug: 'alappuzha-backwater-resort-concept',
          tier: 'Business.exe • ₹2,999',
          chips: ['Day & Overnight Cruises', 'Seasonal Tariffs', 'Direct WhatsApp'],
        },
      ],
      testimonials: [],
    });
  }

  // 2c. Seed Process Steps (01-06 Execution Journey)
  const stepCount = await ProcessStep.countDocuments();
  if (stepCount === 0) {
    await ProcessStep.insertMany([
      {
        stepNumber: '01',
        title: 'Initial WhatsApp Brief',
        duration: 'Day 0 • 15 mins',
        summary:
          'Share your business name, Instagram or Google link, district, and goal directly on WhatsApp or our brief form.',
        deliverable: 'Clear goal alignment without lengthy questionnaires.',
        displayOrder: 1,
        status: 'published',
      },
      {
        stepNumber: '02',
        title: 'Scope & Estimate',
        duration: 'Same Day',
        summary:
          'Lock exact deliverables, package tier (₹999 Starter, ₹2,999 Business, ₹4,999 Store, or ₹9,999+ Software), timeline, and hosting notes.',
        deliverable: 'Written scope and fixed build quote.',
        displayOrder: 2,
        status: 'published',
      },
      {
        stepNumber: '03',
        title: 'Design & Interactive Prototype',
        duration: 'Day 1–2',
        summary:
          'Review a mobile + desktop layout featuring your brand colors, English/Malayalam type, and interactive structure.',
        deliverable: 'Interactive staging preview link.',
        displayOrder: 3,
        status: 'published',
      },
      {
        stepNumber: '04',
        title: 'Development',
        duration: 'Day 2–6+',
        summary:
          'Clean Next.js frontend, Express MVC + MongoDB backend, WhatsApp CTA routing, Meta webhooks, and local SEO schema.',
        deliverable: 'Full coded repository and database setup.',
        displayOrder: 4,
        status: 'published',
      },
      {
        stepNumber: '05',
        title: 'Testing & Optimisation',
        duration: 'Pre-Launch',
        summary:
          'Verify 375px mobile through 1440px desktop layouts, 4G load speeds, structured data, and live inquiry routing.',
        deliverable: 'Verified staging sign-off.',
        displayOrder: 5,
        status: 'published',
      },
      {
        stepNumber: '06',
        title: 'Launch & Handover',
        duration: 'Go-Live Day',
        summary:
          'Domain DNS setup, SSL activation, Search Console sitemap indexing, Admin walkthrough, and complete ownership transfer.',
        deliverable: 'Live site, credentials, and source ownership.',
        displayOrder: 6,
        status: 'published',
      },
    ]);
    console.log('[Seed] Inserted 6 Process Steps');
  }

  // 2b. Seed Advanced Estimator Config
  const estCount = await EstimatorConfig.countDocuments();
  if (estCount === 0) {
    await EstimatorConfig.create({
      headline: 'Configure your build in 30 seconds.',
      subheadline:
        'Pick a base package, page scale, delivery speed, and optional feature modules for a live itemized quote.',
      hostingDisclaimer: 'Hosting & domain registration are billed separately at actuals.',
      expressMultiplierFee: 999,
      expressTimelineNote: 'Priority express build lane (cuts turnaround up to 35%)',
      tiers: [
        {
          id: 'Starter.exe',
          label: 'Starter.exe',
          sub: 'Static site & essential pages',
          basePrice: 999,
          maxPrice: 1999,
          minDays: 1,
          maxDays: 3,
          timelineLabel: '1–3 Days',
          active: true,
        },
        {
          id: 'Business.exe',
          label: 'Business.exe',
          sub: 'Dynamic multi-page SEO + CMS',
          basePrice: 2999,
          maxPrice: 4499,
          minDays: 3,
          maxDays: 6,
          timelineLabel: '3–6 Days',
          active: true,
        },
        {
          id: 'Commerce.exe',
          label: 'Commerce.exe',
          sub: 'E-Commerce + UPI / COD checkout',
          basePrice: 4999,
          maxPrice: 8999,
          minDays: 5,
          maxDays: 10,
          timelineLabel: '5–10 Days',
          active: true,
        },
        {
          id: 'Software.exe',
          label: 'Software.exe',
          sub: 'Custom CRM / MERN web software',
          basePrice: 9999,
          maxPrice: 25000,
          minDays: 7,
          maxDays: 24,
          timelineLabel: '1–4 Weeks',
          active: true,
        },
      ],
      scales: [
        {
          id: 'compact',
          label: '1–4 Pages / Core Flow',
          pagesNote: 'Essential landing or micro-site',
          extraPrice: 0,
          extraDays: 0,
        },
        {
          id: 'growth',
          label: '5–10 Pages / CMS',
          pagesNote: 'Multi-service & district SEO pages',
          extraPrice: 999,
          extraDays: 2,
        },
        {
          id: 'portal',
          label: '10+ Pages / Multi-Role Portal',
          pagesNote: 'Custom dashboards & complex views',
          extraPrice: 2499,
          extraDays: 5,
        },
      ],
      addons: [
        {
          id: 'local_seo',
          label: 'Google Maps + District SEO Pack',
          category: 'Visibility',
          description: 'Google Maps setup, local search schema & indexing',
          price: 499,
          extraDays: 1,
          active: true,
        },
        {
          id: 'meta_crm',
          label: 'Meta Lead Forms + Admin Sync',
          category: 'Automation',
          description: 'Instant IG/FB Lead webhook + IST timestamps + CAPI',
          price: 1499,
          extraDays: 2,
          active: true,
        },
        {
          id: 'malayalam_ui',
          label: 'Malayalam + EN Language Toggle',
          category: 'Localization',
          description: 'Noto Sans Malayalam typography + dual copy switch',
          price: 499,
          extraDays: 1,
          active: true,
        },
        {
          id: 'upi_booking',
          label: 'Razorpay UPI / Slot Booking',
          category: 'Payments',
          description: 'GPay / PhonePe intent checkout or appointment calendar',
          price: 999,
          extraDays: 2,
          active: true,
        },
        {
          id: 'motion_pack',
          label: 'GSAP / Framer Motion Choreography',
          category: 'Design',
          description: 'Scroll-triggered reveals & interactive device previews',
          price: 799,
          extraDays: 1,
          active: true,
        },
        {
          id: 'whatsapp_alerts',
          label: 'Instant Telegram / WhatsApp Alerts',
          category: 'Automation',
          description: 'Sub-2-second lead alert notifications to your phone',
          price: 699,
          extraDays: 1,
          active: true,
        },
      ],
    });
  }

  // 3. Seed Services (4 Pricing Packages + 6 Discipline Pages)
  const serviceCount = await ServicePage.countDocuments();
  if (serviceCount === 0) {
    await ServicePage.insertMany(SERVICES_SEED);
    console.log(`[Seed] Inserted ${SERVICES_SEED.length} services (packages + disciplines)`);
  }

  // 4. Seed All 14 Kerala Districts
  const locCount = await LocationPage.countDocuments();
  if (locCount === 0) {
    const locations = KERALA_DISTRICTS_SEED.map((d) => ({
      slug: d.slug,
      city: d.city,
      district: d.district,
      malayalamName: d.malayalamName,
      heroTitle: `Website & Software Development in ${d.city}`,
      heroSubtitle: `Static & starter websites from ₹999, business websites from ₹2,999, e-commerce from ₹4,999 & custom CRM software from ₹9,999 across ${d.district}. Hosting & domain separate.`,
      answerFirstSummary: `Malayali.exe builds static and starter websites starting at ₹999 (1–3 day delivery), dynamic SEO business websites from ₹2,999, e-commerce stores from ₹4,999, and custom MERN software & CRMs from ₹9,999 in ${d.city} and across ${d.district}. Hosting and domain are billed separately.`,
      localInsight: `Businesses in ${d.city} (${d.malayalamName}) — especially ${d.industryNote} — increasingly lose high-intent buyers when they rely solely on social pages without a fast, Google-indexed website.`,
      body: `## Digital Growth for ${d.city} & ${d.district} Businesses
Whether you run a growing venture near ${d.hubs.slice(0, 3).join(', ')} or serve NRI clients remotely, Malayali.exe pairs clean minimal aesthetics with a relatable Kerala touch.

### How We Help ${d.city} Businesses Rank & Convert
1. **Local Google & Maps Relevance:** Structured \`LocalBusiness\` and \`Service\` JSON-LD schema targeting ${d.city}, ${d.district}, and surrounding commercial hubs (${d.hubs.join(', ')}).
2. **Speed That Works Everywhere:** Next.js server rendering ensures sub-1.5s load times even on busy mobile networks.
3. **Direct WhatsApp & Meta Lead Sync:** Pair your website with Instagram Reels ads so every lead lands cleanly in your CRM with exact timestamps.`,
      topIndustries: d.industryNote.split(',').map((s) => s.trim()),
      nearbyHubs: d.hubs,
      keywords: [
        `website design ${d.city.toLowerCase()}`,
        `web developer in ${d.city.toLowerCase()}`,
        `low cost website ${d.district.toLowerCase()}`,
        `software development ${d.city.toLowerCase()}`,
        `SEO services ${d.city.toLowerCase()}`,
      ],
      faqs: [
        {
          question: `How much does a website or custom software cost in ${d.city}?`,
          answer: `Static & starter multi-section websites start at ₹999 (1–3 day delivery), dynamic SEO business websites start at ₹2,999, e-commerce stores start at ₹4,999, and custom web software/CRMs start at ₹9,999. Hosting and domain are billed separately.`,
        },
        {
          question: `Do you coordinate with clients in ${d.district}?`,
          answer: `Yes! We collaborate smoothly via WhatsApp, Google Meet, and live preview links across ${d.hubs.join(', ')} and all parts of ${d.district}.`,
        },
        {
          question: `Can my ${d.city} business rank on Google and AI search like ChatGPT?`,
          answer: `Yes. Every Malayali.exe Business.exe build includes clean technical SEO, local ${d.city} business markup, FAQ answer blocks, and structured discovery setup.`,
        },
      ],
      metaTitle: `Web Design & Custom Software in ${d.city}, Kerala (From ₹999) | Malayali.exe`,
      metaDescription: `Freelance website developer in ${d.city}, ${d.district}. Static sites from ₹999, business websites from ₹2,999, e-commerce from ₹4,999 & custom CRM from ₹9,999.`,
      status: 'published',
    }));
    await LocationPage.insertMany(locations);
    console.log(`[Seed] Inserted ${locations.length} Kerala district SEO pages`);
  }

  // 5. Seed Honest Concept Projects
  const projectCount = await Project.countDocuments();
  if (projectCount === 0) {
    await Project.insertMany(CONCEPT_PROJECTS_SEED);
    console.log(`[Seed] Inserted ${CONCEPT_PROJECTS_SEED.length} concept portfolio showcases`);
  }

  // 6. Seed All 6 Knowledge Hub Articles
  const postCount = await BlogPost.countDocuments();
  if (postCount === 0) {
    await BlogPost.insertMany(BLOG_POSTS_SEED);
    console.log(`[Seed] Inserted ${BLOG_POSTS_SEED.length} Knowledge Hub guides`);
  }

  // 7. Seed Default Meta Integration + Realistic Demo Leads for CRM testing
  const metaCount = await MetaIntegration.countDocuments();
  if (metaCount === 0) {
    await MetaIntegration.create({
      label: 'Malayali.exe Official Meta Hub',
      pageName: 'Malayali.exe (@malayali.exe)',
      verifyToken: env.metaVerifyToken,
      status: 'needs_setup',
      subscribedForms: [
        {
          formId: 'demo_999_kerala_form',
          formName: 'Malayali.exe ₹999 Website Lead Form',
          enabled: true,
          defaultService: 'Starter.exe (₹999 Static / Starter)',
          fieldMappings: [
            { metaFieldName: 'full_name', crmField: 'name' },
            { metaFieldName: 'phone_number', crmField: 'phone' },
            { metaFieldName: 'business_name', crmField: 'businessName' },
            { metaFieldName: 'city', crmField: 'district' },
          ],
          totalLeadsSynced: 1,
          lastSyncedAt: new Date(Date.now() - 18 * 60 * 1000),
        },
        {
          formId: 'demo_custom_software_form',
          formName: 'Custom Software & E-Commerce Kerala Form',
          enabled: true,
          defaultService: 'Software.exe (₹9,999+ Custom CRM)',
          fieldMappings: [
            { metaFieldName: 'full_name', crmField: 'name' },
            { metaFieldName: 'phone_number', crmField: 'phone' },
            { metaFieldName: 'company_name', crmField: 'businessName' },
            { metaFieldName: 'district', crmField: 'district' },
          ],
          totalLeadsSynced: 1,
          lastSyncedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
        },
      ],
    });
  }

  const leadCount = await Lead.countDocuments();
  if (leadCount === 0) {
    const now = Date.now();
    const seededLeads = await Lead.insertMany([
      {
        name: 'Sample Lead (Meta IG Test)',
        phone: '+91 98471 00001',
        normalizedPhone: normalizeIndianPhone('+91 98471 00001'),
        email: 'sample-ig@example.com',
        businessName: 'Sample Kochi Cafe',
        district: 'Kochi',
        serviceInterest: 'Starter.exe (₹999 Static / Starter)',
        estimatedBudget: '₹999 – ₹1,999',
        dealValueInr: 999,
        message: 'Sample lead showing how Meta Instant Form submissions appear with IST timestamps.',
        source: 'meta_ig',
        status: 'new',
        priority: 'hot',
        submittedAt: new Date(now - 14 * 60 * 1000),
        ingestedAt: new Date(now - 14 * 60 * 1000),
        tags: ['Sample Data', 'Meta Lead Form', 'Kochi'],
        meta: {
          leadgenId: 'demo_ig_lead_1001',
          formId: 'demo_999_kerala_form',
          formName: 'Malayali.exe ₹999 Website Lead Form',
          campaignName: 'Sample Campaign',
          adName: 'Sample Ad Creative',
          platform: 'ig',
          isTest: true,
          rawFieldData: [
            { name: 'full_name', values: ['Sample Lead (Meta IG Test)'] },
            { name: 'phone_number', values: ['+91 98471 00001'] },
            { name: 'business_name', values: ['Sample Kochi Cafe'] },
            { name: 'city', values: ['Kochi'] },
          ],
        },
      },
      {
        name: 'Sample Lead (Estimator Test)',
        phone: '+91 94462 00002',
        normalizedPhone: normalizeIndianPhone('+91 94462 00002'),
        email: 'sample-web@example.com',
        businessName: 'Sample Thrissur Clinic',
        district: 'Thrissur',
        serviceInterest: 'Business.exe (₹2,999+ Business Website)',
        estimatedBudget: '₹2,999 – ₹4,499',
        dealValueInr: 3498,
        message: 'Sample lead generated from the Project Estimator.',
        source: 'chaya_estimator',
        status: 'contacted',
        priority: 'warm',
        submittedAt: new Date(now - 3 * 60 * 60 * 1000),
        ingestedAt: new Date(now - 3 * 60 * 60 * 1000),
        firstContactedAt: new Date(now - 172 * 60 * 1000),
        responseTimeMinutes: 8,
        tags: ['Sample Data', 'Estimator', 'Thrissur'],
        estimatorBreakdown: {
          packageTier: 'Business.exe',
          timeline: '3–6 Days',
          addOns: ['Google Maps + District SEO Pack'],
          estimatedRange: '₹3,498 – ₹4,998',
        },
      },
    ]);

    await WebhookLog.create({
      provider: 'meta',
      eventType: 'test_simulation',
      status: 'success',
      signatureVerified: true,
      leadgenId: 'demo_ig_lead_1001',
      formId: 'demo_999_kerala_form',
      httpStatus: 200,
      summary: 'Seeded initial sample IG Lead Form record for CRM testing',
      createdLeadId: seededLeads[0]._id,
      receivedAt: new Date(now - 14 * 60 * 1000),
    });
  }
}
