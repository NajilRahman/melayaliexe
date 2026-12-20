import mongoose, { Document, Schema } from 'mongoose';

export interface IRedirectRule extends Document {
  fromPath: string;
  toPath: string;
  statusCode: 301 | 302;
  active: boolean;
}

const RedirectRuleSchema = new Schema<IRedirectRule>(
  {
    fromPath: { type: String, required: true, unique: true, trim: true },
    toPath: { type: String, required: true, trim: true },
    statusCode: { type: Number, enum: [301, 302], default: 301 },
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const RedirectRule = mongoose.model<IRedirectRule>('RedirectRule', RedirectRuleSchema);
