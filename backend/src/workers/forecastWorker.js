import { Worker } from 'bullmq';
import { redis } from '../config/redis.js';
import { prisma } from '../config/prisma.js';
import { callForecastService } from '../services/forecastService.js';
import { emitAlert } from '../services/notificationService.js';

const createRecommendations = async (branchId, forecast) => {
  const items = [
    { item: 'Rice', inventory: 72, safety: 6 },
    { item: 'Chicken', inventory: 58, safety: 4 },
    { item: 'Vegetables', inventory: 44, safety: 5 },
  ];

  for (const row of items) {
    const forecastDemand = forecast.predicted_demand / 20;
    const requiredQuantity = forecastDemand - row.inventory + row.safety;
    const variancePct = row.inventory
      ? ((requiredQuantity - row.inventory) / row.inventory) * 100
      : 0;

    await prisma.purchaseRecommendation.create({
      data: {
        branchId,
        item: row.item,
        forecastDemand,
        currentInventory: row.inventory,
        safetyBuffer: row.safety,
        requiredQuantity,
        variancePct,
      },
    });
  }
};

const upsertWasteAndSustainability = async (branchId, forecast) => {
  await prisma.wasteData.create({
    data: {
      branchId,
      date: new Date(),
      wasteKg: forecast.predicted_waste,
      wasteCost: forecast.predicted_cost,
    },
  });

  const co2SavedKg = forecast.predicted_waste * 0.42;
  const mealsSaved = forecast.predicted_waste / 0.5;
  const moneySaved = Math.max(0, forecast.predicted_cost * 0.22);
  const score = Math.max(0, 100 - (forecast.predicted_waste / 100) * 20);

  await prisma.sustainabilityMetric.create({
    data: {
      branchId,
      co2SavedKg,
      mealsSaved,
      moneySaved,
      score,
    },
  });
};

new Worker(
  'forecast-jobs',
  async (job) => {
    const { branchId } = job.data;
    const sales = await prisma.salesData.findMany({
      where: { branchId },
      orderBy: { date: 'desc' },
      take: 120,
    });

    const payload = {
      branch_id: branchId,
      sales: sales.map((s) => ({
        date: s.date,
        quantity_sold: s.quantitySold,
        revenue: s.revenue,
      })),
    };

    const forecast = await callForecastService(payload);

    await prisma.prediction.create({
      data: {
        branchId,
        predictedWaste: forecast.predicted_waste,
        predictedCost: forecast.predicted_cost,
        confidenceScore: forecast.confidence,
        forecastDate: new Date(),
        explainableReason: forecast.reason,
      },
    });

    await createRecommendations(branchId, forecast);
    await upsertWasteAndSustainability(branchId, forecast);

    const avgRevenue = sales.length
      ? sales.reduce((sum, row) => sum + row.revenue, 0) / sales.length
      : 0;
    const latestRevenue = sales[0]?.revenue || 0;
    const revenueDropPct = avgRevenue
      ? ((avgRevenue - latestRevenue) / avgRevenue) * 100
      : 0;

    if (forecast.predicted_waste > 70) {
      const alert = await prisma.alert.create({
        data: {
          branchId,
          type: 'WASTE_SPIKE',
          message: 'Abnormal waste detected for upcoming day',
          severity: 'HIGH',
        },
      });
      emitAlert(alert);
    }

    if (revenueDropPct > 20) {
      const alert = await prisma.alert.create({
        data: {
          branchId,
          type: 'REVENUE_DROP',
          message: `Revenue dropped ${revenueDropPct.toFixed(1)}% from baseline`,
          severity: 'CRITICAL',
        },
      });
      emitAlert(alert);
    }
  },
  { connection: redis },
);
