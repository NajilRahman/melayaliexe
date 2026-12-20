import mongoose, { Document, Schema } from 'mongoose';

export interface IWebhookLog extends Document {
  provider: 'meta' | 'internal';
  eventType: 'leadgen_webhook' | 'manual_backfill' | 'test_simulation' | 'capi_dispatch';
  status: 'success' | 'ignored' | 'failed';
  signatureVerified: boolean;
  leadgenId?: string;
  formId?: string;
  httpStatus: number;
  summary: string;
  rawPayload?: unknown;
  createdLeadId?: mongoose.Types.ObjectId;
  receivedAt: Date;
}

const WebhookLogSchema = new Schema<IWebhookLog>(
  {
    provider: { type: String, enum: ['meta', 'internal'], default: 'meta' },
    eventType: {
      type: String,
      enum: ['leadgen_webhook', 'manual_backfill', 'test_simulation', 'capi_dispatch'],
      required: true,
    },
    status: { type: String, enum: ['success', 'ignored', 'failed'], required: true },
    signatureVerified: { type: Boolean, default: false },
    leadgenId: String,
    formId: String,
    httpStatus: { type: Number, default: 200 },
    summary: { type: String, required: true },
    rawPayload: { type: Schema.Types.Mixed },
    createdLeadId: { type: Schema.Types.ObjectId, ref: 'Lead' },
    receivedAt: { type: Date, default: Date.now, index: true },
  },
  { timestamps: true }
);

export const WebhookLog = mongoose.model<IWebhookLog>('WebhookLog', WebhookLogSchema);
