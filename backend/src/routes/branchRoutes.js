import { Router } from 'express';
import { listBranches } from '../controllers/branchController.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();

router.get('/', authenticate, listBranches);

export default router;
