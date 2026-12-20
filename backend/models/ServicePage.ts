import mongoose, { Document, Schema } from 'mongoose';

export interface IFaqItem {
  question: string;
  answer: string;
}

export interface IServicePage extends Document {
  slug: string;
  title: string;
  malayalamTitle?: string;
  tierTag: string;
  serviceType: 'package' | 'discipline';
  startingPriceInr: number;
  priceLabel: string;
  deliveryDays: string;
  shortTagline: string;
  answerFirstSummary: string;
  body: string;
  whatWeBuild: string[];
  features: string[];
  deliverables: string[];
  technologies: string[];
  idealFor: string[];
  relatedProjectSlugs: string[];
  keywords: string[];
  faqs: IFaqItem[];
  metaTitle: string;
  metaDescription: string;
  featured: boolean;
  displayOrder: number;
  status: 'draft' | 'published';
}

const ServicePageSchema = new Schema<IServicePage>(
  {
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    title: { type: String, required: true, trim: true },
    malayalamTitle: { type: String, trim: true },
    tierTag: { type: String, default: 'Service.exe' },
    serviceType: {
      type: String,
      enum: ['package', 'discipline'],
      default: 'package',
      index: true,
    },
    startingPriceInr: { type: Number, required: true, default: 999 },
    priceLabel: { type: String, required: true, default: 'Starting ₹999' },
    deliveryDays: { type: String, required: true, default: '1–3 Days' },
    shortTagline: { type: String, required: true },
    answerFirstSummary: { type: String, required: true },
    body: { type: String, required: true },
    whatWeBuild: [{ type: String }],
    features: [{ type: String }],
    deliverables: [{ type: String }],
    technologies: [{ type: String }],
    idealFor: [{ type: String }],
    relatedProjectSlugs: [{ type: String }],
    keywords: [{ type: String }],
    faqs: [
      {
        question: { type: String, required: true },
        answer: { type: String, required: true },
      },
    ],
    metaTitle: { type: String, required: true },
    metaDescription: { type: String, required: true },
    featured: { type: Boolean, default: true },
    displayOrder: { type: Number, default: 1 },
    status: { type: String, enum: ['draft', 'published'], default: 'published', index: true },
  },
  { timestamps: true }
);

export const ServicePage = mongoose.model<IServicePage>('ServicePage', ServicePageSchema);
