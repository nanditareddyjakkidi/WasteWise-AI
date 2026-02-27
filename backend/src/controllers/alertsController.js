import { prisma } from '../config/prisma.js';

export const listAlerts = async (req, res, next) => {
  try {
    const alerts = await prisma.alert.findMany({
      where: { branchId: req.query.branchId || undefined },
      orderBy: { createdAt: 'desc' },
      take: 50,
    });
    return res.json(alerts);
  } catch (err) {
    return next(err);
  }
};
