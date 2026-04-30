import { Router } from 'express';
import {
  getPaidResidents,
  getAllResidents,
  createResident,
  getDashboardStats,
  lookupResident,
  getResidentPaymentHistory,
} from '../controllers/residentController';
import { authenticateAdmin } from '../middleware/auth';

const router = Router();

// Public - paid residents list
router.get('/paid', getPaidResidents);

// Public - lookup resident for renewal (search by name/address/phone/txnId)
router.get('/lookup', lookupResident);

// Public - create resident (registration)
router.post('/', createResident);

// Public - payment history for a resident
router.get('/:id/payments', getResidentPaymentHistory);

// Admin protected
router.get('/', authenticateAdmin, getAllResidents);
router.get('/stats', authenticateAdmin, getDashboardStats);

export default router;
