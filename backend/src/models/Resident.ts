import mongoose, { Document, Schema } from 'mongoose';

export type OccupantType = 'single_room' | 'mini_flat' | 'duplex' | 'two_bedroom_flat' | 'other';

export interface IResident extends Document {
  fullName: string;
  landlordName: string;
  propertyAddress: string;
  localGovernmentArea: string;
  communityDevelopmentArea: string;
  occupantType: OccupantType;
  email?: string;
  phone?: string;
  paymentStatus: 'paid' | 'unpaid' | 'pending';
  paymentType: 'monthly' | 'yearly';
  lastPaymentDate?: Date;
  nextPaymentDue?: Date;
  transactionId?: string;
  amountPaid?: number;
  createdAt: Date;
  updatedAt: Date;
}

const ResidentSchema = new Schema<IResident>(
  {
    fullName: { type: String, required: true, trim: true },
    landlordName: { type: String, required: true, trim: true },
    propertyAddress: { type: String, required: true, trim: true },
    localGovernmentArea: { type: String, required: true, trim: true },
    communityDevelopmentArea: { type: String, required: true, trim: true },
    occupantType: {
      type: String,
      required: true,
      enum: ['single_room', 'mini_flat', 'duplex', 'two_bedroom_flat', 'other'],
    },
    email: { type: String, trim: true, lowercase: true },
    phone: { type: String, trim: true },
    paymentStatus: {
      type: String,
      enum: ['paid', 'unpaid', 'pending'],
      default: 'unpaid',
    },
    paymentType: {
      type: String,
      enum: ['monthly', 'yearly'],
      default: 'monthly',
    },
    lastPaymentDate: { type: Date },
    nextPaymentDue: { type: Date },
    transactionId: { type: String },
    amountPaid: { type: Number },
  },
  { timestamps: true }
);

// Index for search
ResidentSchema.index({ fullName: 'text', landlordName: 'text', propertyAddress: 'text' });

export default mongoose.model<IResident>('Resident', ResidentSchema);
