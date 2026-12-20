import mongoose, { Document, Schema } from 'mongoose';

export interface IFieldMapping {
  metaFieldName: string;
  crmField:
    | 'name'
    | 'phone'
    | 'email'
    | 'businessName'
    | 'district'
    | 'serviceInterest'
    | 'estimatedBudget'
    | 'message';
}

export interface IMetaFormConfig {
  formId: string;
  formName: string;
  enabled: boolean;
  defaultService?: string;
  fieldMappings: IFieldMapping[];
  lastSyncedAt?: Date;
  totalLeadsSynced: number;
}

export interface IMetaIntegration extends Document {
  label: string;
  pageId: string;
  pageName: string;
  appId?: string;
  encryptedAppSecret?: string;
  encryptedPageAccessToken?: string;
  verifyToken: string;
  pixelId?: string;
  capiEnabled: boolean;
  autoNotifyTelegram: boolean;
  status: 'connected' | 'needs_setup' | 'error';
  lastWebhookAt?: Date;
  lastError?: string;
  subscribedForms: IMetaFormConfig[];
}

const MetaIntegrationSchema = new Schema<IMetaIntegration>(
  {
    label: { type: String, default: 'Malayali.exe Official Meta Hub' },
    pageId: { type: String, default: '' },
    pageName: { type: String, default: 'Malayali.exe' },
    appId: { type: String, default: '' },
    encryptedAppSecret: { type: String, default: '' },
    encryptedPageAccessToken: { type: String, default: '' },
    verifyToken: { type: String, default: 'malayali_exe_meta_verify_2026' },
    pixelId: { type: String, default: '' },
    capiEnabled: { type: Boolean, default: false },
    autoNotifyTelegram: { type: Boolean, default: true },
    status: {
      type: String,
      enum: ['connected', 'needs_setup', 'error'],
      default: 'needs_setup',
    },
    lastWebhookAt: { type: Date },
    lastError: { type: String },
    subscribedForms: [
      {
        formId: { type: String, required: true },
        formName: { type: String, required: true },
        enabled: { type: Boolean, default: true },
        defaultService: { type: String, default: 'QuickLaunch.exe (₹999 Starter)' },
        fieldMappings: [
          {
            metaFieldName: { type: String, required: true },
            crmField: {
              type: String,
              enum: [
                'name',
                'phone',
                'email',
                'businessName',
                'district',
                'serviceInterest',
                'estimatedBudget',
                'message',
              ],
              required: true,
            },
          },
        ],
        lastSyncedAt: Date,
        totalLeadsSynced: { type: Number, default: 0 },
      },
    ],
  },
  { timestamps: true }
);

export const MetaIntegration = mongoose.model<IMetaIntegration>(
  'MetaIntegration',
  MetaIntegrationSchema
);
