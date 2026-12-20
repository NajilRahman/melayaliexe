import mongoose, { Document, Schema } from 'mongoose';

export interface IEstimatorTier {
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

export interface IEstimatorAddon {
  id: string;
  label: string;
  category: string;
  description: string;
  price: number;
  extraDays: number;
  active: boolean;
}

export interface IEstimatorScale {
  id: string;
  label: string;
  pagesNote: string;
  extraPrice: number;
  extraDays: number;
}

export interface IEstimatorConfig extends Document {
  headline: string;
  subheadline: string;
  hostingDisclaimer: string;
  expressMultiplierFee: number;
  expressTimelineNote: string;
  tiers: IEstimatorTier[];
  scales: IEstimatorScale[];
  addons: IEstimatorAddon[];
}

const EstimatorConfigSchema = new Schema<IEstimatorConfig>(
  {
    headline: { type: String, default: 'Configure your build in 30 seconds.' },
    subheadline: {
      type: String,
      default:
        'Select your base package, page scale, delivery speed, and optional feature modules for a transparent itemized estimate.',
    },
    hostingDisclaimer: {
      type: String,
      default: 'Hosting & domain registration are billed separately at actuals.',
    },
    expressMultiplierFee: { type: Number, default: 999 },
    expressTimelineNote: {
      type: String,
      default: 'Priority express build lane (cuts turnaround up to 35%)',
    },
    tiers: [
      {
        id: { type: String, required: true },
        label: { type: String, required: true },
        sub: { type: String, required: true },
        basePrice: { type: Number, required: true },
        maxPrice: { type: Number, required: true },
        minDays: { type: Number, default: 1 },
        maxDays: { type: Number, default: 3 },
        timelineLabel: { type: String, required: true },
        active: { type: Boolean, default: true },
      },
    ],
    scales: [
      {
        id: { type: String, required: true },
        label: { type: String, required: true },
        pagesNote: { type: String, required: true },
        extraPrice: { type: Number, default: 0 },
        extraDays: { type: Number, default: 0 },
      },
    ],
    addons: [
      {
        id: { type: String, required: true },
        label: { type: String, required: true },
        category: { type: String, default: 'Growth' },
        description: { type: String, default: '' },
        price: { type: Number, required: true },
        extraDays: { type: Number, default: 1 },
        active: { type: Boolean, default: true },
      },
    ],
  },
  { timestamps: true }
);

export const EstimatorConfig = mongoose.model<IEstimatorConfig>(
  'EstimatorConfig',
  EstimatorConfigSchema
);
