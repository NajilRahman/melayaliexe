import { Router } from 'express';
import {
  changePassword,
  getMe,
  loginAdmin,
  logoutAdmin,
} from '../controllers/authController';
import { requireAdmin } from '../middlewares/authMiddleware';

const router = Router();

router.post('/login', loginAdmin);
router.post('/logout', logoutAdmin);
router.get('/me', requireAdmin, getMe);
router.post('/change-password', requireAdmin, changePassword);

export default router;
