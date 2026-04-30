import { Router } from 'express';
import { adminLogin, verifyToken } from '../controllers/authController';
import { authenticateAdmin } from '../middleware/auth';

const router = Router();

router.post('/login', adminLogin);
router.get('/verify', authenticateAdmin, verifyToken);

export default router;
