import { Router } from 'express';
import {
  initializePayment,
  verifyPayment,
  simulatePaymentSuccess,
  getPayments,
  getReceipt,
} from '../controllers/paymentController';
import { authenticateAdmin } from '../middleware/auth';

const router = Router();

router.post('/initialize', initializePayment);
router.post('/verify', verifyPayment);
router.post('/simulate-success', simulatePaymentSuccess);
router.get('/receipt/:transactionId', getReceipt);
router.get('/', authenticateAdmin, getPayments);

export default router;
