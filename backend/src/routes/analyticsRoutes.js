import { Router } from 'express';
import { branchRanking, dashboard, wasteSummary } from '../controllers/analyticsController.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();

router.get('/waste-summary/:branchId', authenticate, wasteSummary);
router.get('/branch-ranking', authenticate, branchRanking);
router.get('/dashboard', authenticate, dashboard);

export default router;
