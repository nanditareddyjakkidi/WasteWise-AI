import { listUploadHistory, parseAndStoreSalesCsv } from '../services/uploadService.js';

export const uploadCsv = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'CSV file is required' });
    }

    const branchId = req.body.branchId;
    if (!branchId) {
      return res.status(400).json({ error: 'branchId is required' });
    }

    const result = await parseAndStoreSalesCsv({
      filePath: req.file.path,
      branchId,
      fileName: req.file.originalname,
      fileSize: req.file.size,
    });
    return res.status(202).json({ message: 'CSV accepted. Forecast job queued.', ...result });
  } catch (err) {
    return next(err);
  }
};

export const uploadHistory = async (req, res, next) => {
  try {
    const rows = await listUploadHistory(req.user.organizationId);
    return res.json(rows);
  } catch (err) {
    return next(err);
  }
};
