import { Router } from 'express';
import { getDashboardAnalytics } from '../controllers/analyticsController';
import { requireAdmin } from '../middlewares/authMiddleware';

const router = Router();
router.use(requireAdmin);
router.get('/overview', getDashboardAnalytics);

export default router;
