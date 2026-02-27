import fs from 'fs';
import csv from 'csv-parser';
import { prisma } from '../config/prisma.js';
import { forecastQueue } from '../queues/forecastQueue.js';

export const parseAndStoreSalesCsv = async ({ filePath, branchId }) =>
  new Promise((resolve, reject) => {
    const records = [];

    fs.createReadStream(filePath)
      .pipe(csv())
      .on('data', (row) => {
        records.push({
          branchId,
          date: new Date(row.date),
          itemName: row.item_name,
          quantitySold: Number(row.quantity_sold || 0),
          revenue: Number(row.revenue || 0),
        });
      })
      .on('end', async () => {
        try {
          if (records.length) {
            await prisma.salesData.createMany({ data: records });
          }
          await forecastQueue.add('run-forecast', { branchId });
          resolve({ inserted: records.length });
        } catch (err) {
          reject(err);
        }
      })
      .on('error', reject);
  });
