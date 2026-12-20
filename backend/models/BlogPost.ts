import mongoose, { Document, Schema } from 'mongoose';
import { IFaqItem } from './ServicePage';

export interface IBlogPost extends Document {
  slug: string;
  title: string;
  category: string;
  coverImage?: string;
  readingTimeMinutes: number;
  answerFirstSummary: string;
  body: string;
  keywords: string[];
  faqs: IFaqItem[];
  metaTitle: string;
  metaDescription: string;
  publishedAt: Date;
  status: 'draft' | 'published';
}

const BlogPostSchema = new Schema<IBlogPost>(
  {
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    title: { type: String, required: true, trim: true },
    category: { type: String, default: 'Kerala Business Digital Guide' },
    coverImage: { type: String, default: '/images/studio-desk.jpg' },
    readingTimeMinutes: { type: Number, default: 4 },
    answerFirstSummary: { type: String, required: true },
    body: { type: String, required: true },
    keywords: [{ type: String }],
    faqs: [
      {
        question: { type: String, required: true },
        answer: { type: String, required: true },
      },
    ],
    metaTitle: { type: String, required: true },
    metaDescription: { type: String, required: true },
    publishedAt: { type: Date, default: Date.now },
    status: { type: String, enum: ['draft', 'published'], default: 'published', index: true },
  },
  { timestamps: true }
);

export const BlogPost = mongoose.model<IBlogPost>('BlogPost', BlogPostSchema);
