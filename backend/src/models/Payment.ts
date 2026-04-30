import mongoose, { Document, Schema } from 'mongoose';

export interface IPayment extends Document {
  transactionId: string;
  residentId: mongoose.Types.ObjectId;
  landlordName: string;
  propertyAddress: string;
  communityDevelopmentArea: string;
  amount: number;
  paymentType: 'monthly' | 'yearly';
  paymentMethod: 'card' | 'transfer';
  status: 'paid' | 'unpaid' | 'pending' | 'failed';
  monnifyReference?: string;
  monnifyTransactionRef?: string;
  paidAt?: Date;
  receiptUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}

const PaymentSchema = new Schema<IPayment>(
  {
    transactionId: {
      type: String,
      required: true,
      unique: true,
      default: () => `TXN-${Math.floor(Math.random() * 900000) + 100000}`,
    },
    residentId: { type: Schema.Types.ObjectId, ref: 'Resident', required: true },
    landlordName: { type: String, required: true },
    propertyAddress: { type: String, required: true },
    communityDevelopmentArea: { type: String, required: true },
    amount: { type: Number, required: true },
    paymentType: { type: String, enum: ['monthly', 'yearly'], required: true },
    paymentMethod: { type: String, enum: ['card', 'transfer'], required: true },
    status: { type: String, enum: ['paid', 'unpaid', 'pending', 'failed'], default: 'pending' },
    monnifyReference: { type: String },
    monnifyTransactionRef: { type: String },
    paidAt: { type: Date },
    receiptUrl: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model<IPayment>('Payment', PaymentSchema);
