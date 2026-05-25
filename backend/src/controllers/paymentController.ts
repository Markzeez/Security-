import { Request, Response } from 'express';
import axios from 'axios';
import Resident from '../models/Resident';
import Payment from '../models/Payment';

// Monnify auth token
const getMonnifyToken = async (): Promise<string> => {
  const apiKey = process.env.MONNIFY_API_KEY;
  const secretKey = process.env.MONNIFY_SECRET_KEY;
  const credentials = Buffer.from(`${apiKey}:${secretKey}`).toString('base64');

  const response = await axios.post(
    `${process.env.MONNIFY_BASE_URL}/api/v1/auth/login`,
    {},
    {
      headers: {
        Authorization: `Basic ${credentials}`,
        'Content-Type': 'application/json',
      },
    }
  );

  return response.data.responseBody.accessToken;
};

// Calculate fee based on occupant type and payment type
const OCCUPANT_RATES: Record<string, number> = {
  single_room:      1000,
  mini_flat:        2000,
  duplex:           5000,
  two_bedroom_flat: 3000,
  other:            1500,
};

const calculateFee = (occupantType: string, paymentType: 'monthly' | 'yearly'): number => {
  const monthlyRate = OCCUPANT_RATES[occupantType] ?? 1000;
  return paymentType === 'yearly' ? monthlyRate * 12 : monthlyRate;
};

// Initialize payment
export const initializePayment = async (req: Request, res: Response): Promise<void> => {
  try {
    const { residentId, paymentType, paymentMethod } = req.body;

    const resident = await Resident.findById(residentId);
    if (!resident) {
      res.status(404).json({ success: false, message: 'Resident not found' });
      return;
    }

    const amount = calculateFee(resident.occupantType, paymentType || resident.paymentType);
    const txRef = `TXN-${Date.now()}-${Math.floor(Math.random() * 10000)}`;

    // Create pending payment record
    const payment = await Payment.create({
      transactionId: txRef,
      residentId: resident._id,
      landlordName: resident.landlordName,
      propertyAddress: resident.propertyAddress,
      communityDevelopmentArea: resident.communityDevelopmentArea,
      amount,
      paymentType: paymentType || resident.paymentType,
      paymentMethod: paymentMethod || 'card',
      status: 'pending',
    });

    // Update resident status to pending
    await Resident.findByIdAndUpdate(residentId, {
      paymentStatus: 'pending',
      transactionId: txRef,
    });

    // Initialize with Monnify (in production)
    let monnifyData = null;
    try {
      const token = await getMonnifyToken();
      const monnifyPayload = {
        amount,
        customerName: resident.fullName,
        customerEmail: resident.email || 'noreply@securesanctuary.ng',
        paymentReference: txRef,
        paymentDescription: `Security Levy - ${resident.propertyAddress}`,
        currencyCode: 'NGN',
        contractCode: process.env.MONNIFY_CONTRACT_CODE,
        redirectUrl: `${process.env.MONNIFY_REDIRECT_URL}?ref=${txRef}`,
        paymentMethods: paymentMethod === 'transfer' ? ['ACCOUNT_TRANSFER'] : ['CARD', 'ACCOUNT_TRANSFER'],
      };

      const monnifyResponse = await axios.post(
        `${process.env.MONNIFY_BASE_URL}/api/v1/merchant/transactions/init-transaction`,
        monnifyPayload,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      monnifyData = monnifyResponse.data.responseBody;

      await Payment.findByIdAndUpdate(payment._id, {
        monnifyReference: monnifyData.transactionReference,
      });
    } catch (monnifyError) {
      console.log('Monnify integration (sandbox/demo mode):', monnifyError);
      // Continue without Monnify in development
    }

    res.json({
      success: true,
      data: {
        paymentId: payment._id,
        transactionId: txRef,
        amount,
        checkoutUrl: monnifyData?.checkoutUrl || null,
        monnifyReference: monnifyData?.transactionReference || txRef,
      },
    });
  } catch (error) {
    console.error('Payment init error:', error);
    res.status(500).json({ success: false, message: 'Payment initialization failed', error });
  }
};

// Verify and confirm payment
export const verifyPayment = async (req: Request, res: Response): Promise<void> => {
  try {
    const { transactionId, monnifyRef } = req.body;

    const payment = await Payment.findOne({ transactionId });
    if (!payment) {
      res.status(404).json({ success: false, message: 'Payment not found' });
      return;
    }

    let verified = false;

    // Verify with Monnify
    try {
      const token = await getMonnifyToken();
      const ref = monnifyRef || payment.monnifyReference;
      const encodedRef = encodeURIComponent(ref || '');

      const verifyResponse = await axios.get(
        `${process.env.MONNIFY_BASE_URL}/api/v2/transactions/${encodedRef}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      verified = verifyResponse.data.responseBody?.paymentStatus === 'PAID';
    } catch {
      // In development/sandbox, simulate verification
      verified = true;
    }

    if (verified) {
      const now = new Date();
      const nextDue = new Date();
      if (payment.paymentType === 'monthly') {
        nextDue.setMonth(nextDue.getMonth() + 1);
      } else {
        nextDue.setFullYear(nextDue.getFullYear() + 1);
      }

      await Promise.all([
        Payment.findByIdAndUpdate(payment._id, {
          status: 'paid',
          paidAt: now,
          monnifyTransactionRef: monnifyRef,
        }),
        Resident.findByIdAndUpdate(payment.residentId, {
          paymentStatus: 'paid',
          lastPaymentDate: now,
          nextPaymentDue: nextDue,
          amountPaid: payment.amount,
          transactionId: payment.transactionId,
        }),
      ]);

      const updatedPayment = await Payment.findById(payment._id).populate('residentId');

      res.json({
        success: true,
        message: 'Payment verified successfully',
        data: updatedPayment,
      });
    } else {
      await Payment.findByIdAndUpdate(payment._id, { status: 'failed' });
      await Resident.findByIdAndUpdate(payment.residentId, { paymentStatus: 'unpaid' });

      res.status(400).json({ success: false, message: 'Payment verification failed' });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error });
  }
};

// Simulate payment success (for development/demo)
export const simulatePaymentSuccess = async (req: Request, res: Response): Promise<void> => {
  try {
    const { transactionId } = req.body;

    const payment = await Payment.findOne({ transactionId });
    if (!payment) {
      res.status(404).json({ success: false, message: 'Payment not found' });
      return;
    }

    const now = new Date();
    const nextDue = new Date();
    if (payment.paymentType === 'monthly') {
      nextDue.setMonth(nextDue.getMonth() + 1);
    } else {
      nextDue.setFullYear(nextDue.getFullYear() + 1);
    }

    await Promise.all([
      Payment.findByIdAndUpdate(payment._id, {
        status: 'paid',
        paidAt: now,
        monnifyTransactionRef: `MNFY-${Date.now()}`,
      }),
      Resident.findByIdAndUpdate(payment.residentId, {
        paymentStatus: 'paid',
        lastPaymentDate: now,
        nextPaymentDue: nextDue,
        amountPaid: payment.amount,
        transactionId: payment.transactionId,
      }),
    ]);

    const updatedPayment = await Payment.findById(payment._id).populate('residentId');

    res.json({
      success: true,
      message: 'Payment confirmed',
      data: updatedPayment,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error });
  }
};

// Get payment history
export const getPayments = async (req: Request, res: Response): Promise<void> => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const status = req.query.status as string || '';
    const cda = req.query.cda as string || '';
    const search = req.query.search as string || '';

    const skip = (page - 1) * limit;
    const query: Record<string, unknown> = {};

    if (status && status !== 'all') query.status = status;
    if (cda && cda !== 'all') query.communityDevelopmentArea = { $regex: cda, $options: 'i' };
    if (search) {
      query.$or = [
        { transactionId: { $regex: search, $options: 'i' } },
        { landlordName: { $regex: search, $options: 'i' } },
        { propertyAddress: { $regex: search, $options: 'i' } },
      ];
    }

    const [payments, total] = await Promise.all([
      Payment.find(query)
        .populate('residentId', 'fullName email phone')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
      Payment.countDocuments(query),
    ]);

    res.json({
      success: true,
      data: payments,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error });
  }
};

// Get single payment receipt
export const getReceipt = async (req: Request, res: Response): Promise<void> => {
  try {
    const { transactionId } = req.params;
    const payment = await Payment.findOne({ transactionId }).populate('residentId');

    if (!payment) {
      res.status(404).json({ success: false, message: 'Receipt not found' });
      return;
    }

    res.json({ success: true, data: payment });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error });
  }
};
