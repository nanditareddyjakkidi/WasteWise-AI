import { Router } from 'express';
import multer from 'multer';
import { uploadCsv, uploadHistory } from '../controllers/uploadController.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = Router();

const upload = multer({
  dest: 'uploads/',
  limits: { fileSize: 2 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (!file.originalname.endsWith('.csv')) {
      return cb(new Error('Only CSV files are supported'));
    }
    return cb(null, true);
  },
});

router.post('/sales', authenticate, authorize('OWNER', 'MANAGER'), upload.single('file'), uploadCsv);
router.get('/history', authenticate, uploadHistory);

export default router;
