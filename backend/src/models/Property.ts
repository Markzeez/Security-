import mongoose, { Document, Schema } from 'mongoose';

export interface IProperty extends Document {
  address: string;
  landlordName: string;
  localGovernmentArea: string;
  communityDevelopmentArea: string;
  feeType: 'security_levy' | 'service_charge';
  residentCount: number;
  lastPaymentDate?: Date;
  nextPaymentDue?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const PropertySchema = new Schema<IProperty>(
  {
    address: { type: String, required: true, trim: true },
    landlordName: { type: String, required: true, trim: true },
    localGovernmentArea: { type: String, required: true, trim: true },
    communityDevelopmentArea: { type: String, required: true, trim: true },
    feeType: {
      type: String,
      enum: ['security_levy', 'service_charge'],
      required: true,
    },
    residentCount: { type: Number, default: 0, min: 0 },
    lastPaymentDate: { type: Date },
    nextPaymentDue: { type: Date },
  },
  { timestamps: true }
);

// Compound unique index for address + landlordName + feeType
PropertySchema.index({ address: 1, landlordName: 1, feeType: 1 }, { unique: true });

export default mongoose.model<IProperty>('Property', PropertySchema);
