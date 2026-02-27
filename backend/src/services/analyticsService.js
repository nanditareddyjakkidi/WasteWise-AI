import { prisma } from '../config/prisma.js';

export const getWasteSummary = async (branchId) => {
  const sales = await prisma.salesData.findMany({ where: { branchId } });
  const waste = await prisma.wasteData.findMany({ where: { branchId } });

  const totalRevenue = sales.reduce((sum, row) => sum + row.revenue, 0);
  const totalWasteCost = waste.reduce((sum, row) => sum + row.wasteCost, 0);
  const totalWasteKg = waste.reduce((sum, row) => sum + row.wasteKg, 0);

  const wastePct = totalRevenue ? (totalWasteCost / totalRevenue) * 100 : 0;

  return {
    totalRevenue,
    totalWasteCost,
    totalWasteKg,
    wastePct: Number(wastePct.toFixed(2)),
  };
};

export const getBranchRanking = async (organizationId) => {
  const branches = await prisma.branch.findMany({ where: { organizationId } });

  const scored = await Promise.all(
    branches.map(async (branch) => {
      const summary = await getWasteSummary(branch.id);
      const score = Math.max(0, 100 - summary.wastePct * 8);
      return {
        branchId: branch.id,
        branchName: branch.name,
        efficiencyScore: Number(score.toFixed(1)),
      };
    }),
  );

  return scored.sort((a, b) => b.efficiencyScore - a.efficiencyScore);
};
