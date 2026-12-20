import mongoose, { Document, Schema } from 'mongoose';

export interface IProcessStep extends Document {
  stepNumber: string;
  title: string;
  duration: string;
  summary: string;
  deliverable: string;
  displayOrder: number;
  status: 'draft' | 'published';
}

const ProcessStepSchema = new Schema<IProcessStep>(
  {
    stepNumber: { type: String, required: true, trim: true },
    title: { type: String, required: true, trim: true },
    duration: { type: String, required: true, trim: true },
    summary: { type: String, required: true, trim: true },
    deliverable: { type: String, required: true, trim: true },
    displayOrder: { type: Number, default: 1 },
    status: { type: String, enum: ['draft', 'published'], default: 'published' },
  },
  { timestamps: true }
);

export const ProcessStep = mongoose.model<IProcessStep>('ProcessStep', ProcessStepSchema);
