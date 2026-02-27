import { Router } from 'express';
import { runForecast } from '../controllers/forecastController.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = Router();

router.post('/run', authenticate, authorize('OWNER', 'MANAGER'), runForecast);

export default router;
