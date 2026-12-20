import mongoose, { Document, Schema } from 'mongoose';

export type ProjectCategory = 'Websites' | 'E-commerce' | 'Software' | 'UI/UX';
export type ProjectKind = 'concept' | 'client';

export interface IProject extends Document {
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
  objectives: string[];
  challenge: string;
  designApproach: string;
  developmentApproach: string;
  solution: string;
  outcomeMetric: string;
  actualOutcomes: string[];
  techStack: string[];
  liveUrl?: string;
  accentLabel: string;
  featured: boolean;
  status: 'draft' | 'published';
}

const ProjectSchema = new Schema<IProject>(
  {
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    title: { type: String, required: true, trim: true },
    clientName: { type: String, required: true, trim: true },
    district: { type: String, required: true, trim: true },
    industry: { type: String, required: true, trim: true },
    category: {
      type: String,
      enum: ['Websites', 'E-commerce', 'Software', 'UI/UX'],
      default: 'Websites',
      index: true,
    },
    projectKind: {
      type: String,
      enum: ['concept', 'client'],
      default: 'concept',
      index: true,
    },
    tierTag: { type: String, default: 'Business.exe' },
    summary: { type: String, required: true },
    heroImage: { type: String, default: '/images/concept-cafe.jpg' },
    desktopPreviewImage: { type: String },
    mobilePreviewImage: { type: String },
    objectives: [{ type: String }],
    challenge: { type: String, required: true },
    designApproach: { type: String, default: '' },
    developmentApproach: { type: String, default: '' },
    solution: { type: String, required: true },
    outcomeMetric: { type: String, required: true },
    actualOutcomes: [{ type: String }],
    techStack: [{ type: String }],
    liveUrl: { type: String },
    accentLabel: { type: String, default: 'Concept Showcase' },
    featured: { type: Boolean, default: true },
    status: { type: String, enum: ['draft', 'published'], default: 'published', index: true },
  },
  { timestamps: true }
);

export const Project = mongoose.model<IProject>('Project', ProjectSchema);
