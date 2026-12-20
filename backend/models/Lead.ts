import mongoose, { Document, Schema } from 'mongoose';

export type LeadSource =
  | 'meta_ig'
  | 'meta_fb'
  | 'website_form'
  | 'chaya_estimator'
  | 'whatsapp_click'
  | 'manual';

export type LeadStatus =
  | 'new'
  | 'contacted'
  | 'discovery'
  | 'proposal_sent'
  | 'won'
  | 'lost';

export interface ILeadNote {
  text: string;
  author: string;
  createdAt: Date;
}

export interface ILead extends Document {
  name: string;
  phone: string;
  normalizedPhone: string;
  email?: string;
  businessName?: string;
  district?: string;
  serviceInterest?: string;
  estimatedBudget?: string;
  dealValueInr?: number;
  message?: string;
  source: LeadSource;
  status: LeadStatus;
  priority: 'hot' | 'warm' | 'normal';
  isDuplicate: boolean;
  duplicateOf?: mongoose.Types.ObjectId;
  submittedAt: Date;
  ingestedAt: Date;
  firstContactedAt?: Date;
  responseTimeMinutes?: number;
  followUpAt?: Date;
  tags: string[];
  notes: ILeadNote[];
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
    pageId?: string;
    adId?: string;
    adName?: string;
    adsetId?: string;
    adsetName?: string;
    campaignId?: string;
    campaignName?: string;
    platform?: string;
    isTest?: boolean;
    rawFieldData?: Array<{ name: string; values: string[] }>;
    capiEventsSent?: Array<{
      eventName: string;
      sentAt: Date;
      status: 'sent' | 'failed';
      responseCode?: number;
    }>;
  };
}

const LeadSchema = new Schema<ILead>(
  {
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    normalizedPhone: { type: String, index: true, trim: true },
    email: { type: String, lowercase: true, trim: true },
    businessName: { type: String, trim: true },
    district: { type: String, trim: true, index: true },
    serviceInterest: { type: String, trim: true },
    estimatedBudget: { type: String, trim: true },
    dealValueInr: { type: Number, default: 0 },
    message: { type: String, trim: true },
    source: {
      type: String,
      enum: ['meta_ig', 'meta_fb', 'website_form', 'chaya_estimator', 'whatsapp_click', 'manual'],
      default: 'website_form',
      index: true,
    },
    status: {
      type: String,
      enum: ['new', 'contacted', 'discovery', 'proposal_sent', 'won', 'lost'],
      default: 'new',
      index: true,
    },
    priority: { type: String, enum: ['hot', 'warm', 'normal'], default: 'warm' },
    isDuplicate: { type: Boolean, default: false },
    duplicateOf: { type: Schema.Types.ObjectId, ref: 'Lead' },
    submittedAt: { type: Date, default: Date.now, index: true },
    ingestedAt: { type: Date, default: Date.now },
    firstContactedAt: { type: Date },
    responseTimeMinutes: { type: Number },
    followUpAt: { type: Date },
    tags: [{ type: String, trim: true }],
    notes: [
      {
        text: { type: String, required: true },
        author: { type: String, default: 'Admin' },
        createdAt: { type: Date, default: Date.now },
      },
    ],
    estimatorBreakdown: {
      packageTier: String,
      timeline: String,
      addOns: [String],
      estimatedRange: String,
    },
    meta: {
      leadgenId: { type: String, sparse: true, unique: true },
      formId: { type: String, index: true },
      formName: String,
      pageId: String,
      adId: String,
      adName: String,
      adsetId: String,
      adsetName: String,
      campaignId: String,
      campaignName: String,
      platform: String,
      isTest: { type: Boolean, default: false },
      rawFieldData: [
        {
          name: String,
          values: [String],
        },
      ],
      capiEventsSent: [
        {
          eventName: String,
          sentAt: Date,
          status: { type: String, enum: ['sent', 'failed'] },
          responseCode: Number,
        },
      ],
    },
  },
  { timestamps: true }
);

export function normalizeIndianPhone(phone: string): string {
  const digits = (phone || '').replace(/\D/g, '');
  if (digits.length >= 10) {
    return digits.slice(-10);
  }
  return digits;
}

LeadSchema.pre('save', function (next) {
  if (this.phone) {
    this.normalizedPhone = normalizeIndianPhone(this.phone);
  }
  next();
});

export const Lead = mongoose.model<ILead>('Lead', LeadSchema);
