import mongoose, { Document, Schema } from 'mongoose';
import { IFaqItem } from './ServicePage';

export interface ILocationPage extends Document {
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
  faqs: IFaqItem[];
  metaTitle: string;
  metaDescription: string;
  status: 'draft' | 'published';
}

const LocationPageSchema = new Schema<ILocationPage>(
  {
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    city: { type: String, required: true, trim: true },
    district: { type: String, required: true, trim: true },
    malayalamName: { type: String, required: true, trim: true },
    heroTitle: { type: String, required: true },
    heroSubtitle: { type: String, required: true },
    answerFirstSummary: { type: String, required: true },
    localInsight: { type: String, required: true },
    body: { type: String, required: true },
    topIndustries: [{ type: String }],
    nearbyHubs: [{ type: String }],
    keywords: [{ type: String }],
    faqs: [
      {
        question: { type: String, required: true },
        answer: { type: String, required: true },
      },
    ],
    metaTitle: { type: String, required: true },
    metaDescription: { type: String, required: true },
    status: { type: String, enum: ['draft', 'published'], default: 'published', index: true },
  },
  { timestamps: true }
);

export const LocationPage = mongoose.model<ILocationPage>('LocationPage', LocationPageSchema);
