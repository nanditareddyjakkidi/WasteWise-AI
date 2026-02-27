import { forecastQueue } from '../queues/forecastQueue.js';

export const runForecast = async (req, res, next) => {
  try {
    const branchId = req.body.branchId;
    if (!branchId) {
      return res.status(400).json({ error: 'branchId is required' });
    }

    await forecastQueue.add('run-forecast', { branchId });
    return res.status(202).json({ message: 'Forecast job queued', branchId });
  } catch (err) {
    return next(err);
  }
};
