import { Router } from 'express';
import { listAlerts } from '../controllers/alertsController.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();

router.get('/', authenticate, listAlerts);

export default router;
