import { Request, Response } from 'express';
import Resident from '../models/Resident';
import Payment from '../models/Payment';

// Get all paid residents with pagination
export const getPaidResidents = async (req: Request, res: Response): Promise<void> => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const search = req.query.search as string || '';

    const skip = (page - 1) * limit;

    const query: Record<string, unknown> = { paymentStatus: 'paid' };

    if (search) {
      query.$or = [
        { fullName: { $regex: search, $options: 'i' } },
        { landlordName: { $regex: search, $options: 'i' } },
        { propertyAddress: { $regex: search, $options: 'i' } },
        { communityDevelopmentArea: { $regex: search, $options: 'i' } },
      ];
    }

    const [residents, total] = await Promise.all([
      Resident.find(query).sort({ lastPaymentDate: -1 }).skip(skip).limit(limit),
      Resident.countDocuments(query),
    ]);

    res.json({
      success: true,
      data: residents,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
        hasNext: page < Math.ceil(total / limit),
        hasPrev: page > 1,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error });
  }
};

// Get all residents (admin)
export const getAllResidents = async (req: Request, res: Response): Promise<void> => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const search = req.query.search as string || '';
    const status = req.query.status as string || '';
    const cda = req.query.cda as string || '';

    const skip = (page - 1) * limit;
    const query: Record<string, unknown> = {};

    if (status && status !== 'all') query.paymentStatus = status;
    if (cda && cda !== 'all') query.communityDevelopmentArea = { $regex: cda, $options: 'i' };

    if (search) {
      query.$or = [
        { fullName: { $regex: search, $options: 'i' } },
        { landlordName: { $regex: search, $options: 'i' } },
        { propertyAddress: { $regex: search, $options: 'i' } },
        { transactionId: { $regex: search, $options: 'i' } },
      ];
    }

    const [residents, total] = await Promise.all([
      Resident.find(query).sort({ createdAt: -1 }).skip(skip).limit(limit),
      Resident.countDocuments(query),
    ]);

    res.json({
      success: true,
      data: residents,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
        hasNext: page < Math.ceil(total / limit),
        hasPrev: page > 1,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error });
  }
};

// Create resident
export const createResident = async (req: Request, res: Response): Promise<void> => {
  try {
    const {
      fullName,
      landlordName,
      propertyAddress,
      localGovernmentArea,
      communityDevelopmentArea,
      occupantType,
      email,
      phone,
      paymentType,
    } = req.body;

    const validOccupantTypes = ['single_room', 'mini_flat', 'duplex', 'two_bedroom_flat', 'other'];
    if (!occupantType || !validOccupantTypes.includes(occupantType)) {
      res.status(400).json({ success: false, message: 'Invalid or missing occupant type' });
      return;
    }

    // Check if resident with same address already exists
    const existing = await Resident.findOne({ propertyAddress, landlordName });
    if (existing) {
      res.status(400).json({
        success: false,
        message: 'A resident with this address and landlord already exists',
      });
      return;
    }

    const resident = await Resident.create({
      fullName,
      landlordName,
      propertyAddress,
      localGovernmentArea,
      communityDevelopmentArea,
      occupantType,
      email,
      phone,
      paymentType: paymentType || 'monthly',
      paymentStatus: 'unpaid',
    });

    res.status(201).json({
      success: true,
      message: 'Resident registered successfully',
      data: resident,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error });
  }
};

// Lookup resident by name / address / phone / transactionId (for renewal)
export const lookupResident = async (req: Request, res: Response): Promise<void> => {
  try {
    const query = (req.query.q as string || '').trim();
    if (!query || query.length < 3) {
      res.status(400).json({ success: false, message: 'Search query must be at least 3 characters' });
      return;
    }

    const residents = await Resident.find({
      $or: [
        { fullName:        { $regex: query, $options: 'i' } },
        { landlordName:    { $regex: query, $options: 'i' } },
        { propertyAddress: { $regex: query, $options: 'i' } },
        { phone:           { $regex: query, $options: 'i' } },
        { transactionId:   { $regex: query, $options: 'i' } },
      ],
    }).limit(10).sort({ updatedAt: -1 });

    res.json({ success: true, data: residents });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error });
  }
};

// Get payment history for a single resident
export const getResidentPaymentHistory = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const payments = await (await import('../models/Payment')).default
      .find({ residentId: id })
      .sort({ createdAt: -1 });
    res.json({ success: true, data: payments });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error });
  }
};

// Get dashboard stats
export const getDashboardStats = async (req: Request, res: Response): Promise<void> => {
  try {
    const [total, paid, unpaid, pending, payments] = await Promise.all([
      Resident.countDocuments(),
      Resident.countDocuments({ paymentStatus: 'paid' }),
      Resident.countDocuments({ paymentStatus: 'unpaid' }),
      Resident.countDocuments({ paymentStatus: 'pending' }),
      Payment.find({ status: 'paid' }).select('amount'),
    ]);

    const totalCollections = payments.reduce((sum, p) => sum + p.amount, 0);

    res.json({
      success: true,
      data: {
        totalProperties: total,
        paidCount: paid,
        unpaidCount: unpaid,
        pendingCount: pending,
        totalCollections,
        activePercentage: total > 0 ? Math.round((paid / total) * 100) : 0,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error });
  }
};
