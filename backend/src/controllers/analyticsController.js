import { prisma } from '../config/prisma.js';
import { getBranchRanking, getWasteSummary } from '../services/analyticsService.js';

export const wasteSummary = async (req, res, next) => {
  try {
    const summary = await getWasteSummary(req.params.branchId);
    return res.json(summary);
  } catch (err) {
    return next(err);
  }
};

export const branchRanking = async (req, res, next) => {
  try {
    const ranking = await getBranchRanking(req.user.organizationId);
    return res.json(ranking);
  } catch (err) {
    return next(err);
  }
};

export const dashboard = async (req, res, next) => {
  try {
    const organizationId = req.user.organizationId;
    const branches = await prisma.branch.findMany({
      where: { organizationId },
      select: { id: true },
    });
    const branchIds = branches.map((b) => b.id);

    const [salesRows, wasteRows, predictions, alerts, recommendations] = await Promise.all([
      prisma.salesData.findMany({
        where: { branchId: { in: branchIds } },
        select: { revenue: true, quantitySold: true },
      }),
      prisma.wasteData.findMany({
        where: { branchId: { in: branchIds } },
        select: { wasteCost: true, wasteKg: true },
      }),
      prisma.prediction.findMany({
        where: { branchId: { in: branchIds } },
        orderBy: { createdAt: 'desc' },
        take: 7,
      }),
      prisma.alert.findMany({
        where: { branchId: { in: branchIds } },
        orderBy: { createdAt: 'desc' },
        take: 10,
      }),
      prisma.purchaseRecommendation.findMany({
        where: { branchId: { in: branchIds } },
        orderBy: { createdAt: 'desc' },
        take: 20,
      }),
    ]);

    const totalSales = salesRows.reduce((sum, row) => sum + row.revenue, 0);
    const totalItemsSold = salesRows.reduce((sum, row) => sum + row.quantitySold, 0);
    const wasteCost = wasteRows.reduce((sum, row) => sum + row.wasteCost, 0);
    const wasteKg = wasteRows.reduce((sum, row) => sum + row.wasteKg, 0);
    const wastePercentage = totalSales ? Number(((wasteCost / totalSales) * 100).toFixed(2)) : 0;

    return res.json({
      totalSales,
      wasteCost,
      wasteKg,
      wastePercentage,
      totalItemsSold,
      predictions,
      alerts,
      recommendations,
    });
  } catch (err) {
    return next(err);
  }
};
