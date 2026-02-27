import { parseAndStoreSalesCsv } from '../services/uploadService.js';

export const uploadCsv = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'CSV file is required' });
    }

    const branchId = req.body.branchId;
    if (!branchId) {
      return res.status(400).json({ error: 'branchId is required' });
    }

    const result = await parseAndStoreSalesCsv({ filePath: req.file.path, branchId });
    return res.status(202).json({ message: 'CSV accepted. Forecast job queued.', ...result });
  } catch (err) {
    return next(err);
  }
};
