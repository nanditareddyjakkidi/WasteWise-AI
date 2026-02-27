import fs from 'fs';
import csv from 'csv-parser';
import { prisma } from '../config/prisma.js';
import { forecastQueue } from '../queues/forecastQueue.js';

export const parseAndStoreSalesCsv = async ({ filePath, branchId, fileName, fileSize }) =>
  new Promise((resolve, reject) => {
    const records = [];
    let uploadHistoryId = null;

    prisma.uploadHistory
      .create({
        data: {
          branchId,
          fileName: fileName || 'unknown.csv',
          fileSize: fileSize || 0,
          status: 'Processing',
        },
      })
      .then((history) => {
        uploadHistoryId = history.id;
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
          if (uploadHistoryId) {
            await prisma.uploadHistory.update({
              where: { id: uploadHistoryId },
              data: { status: 'Processed' },
            });
          }
          resolve({ inserted: records.length });
        } catch (err) {
          if (uploadHistoryId) {
            await prisma.uploadHistory.update({
              where: { id: uploadHistoryId },
              data: { status: 'Failed' },
            });
          }
          reject(err);
        }
      })
      .on('error', async (err) => {
        if (uploadHistoryId) {
          await prisma.uploadHistory.update({
            where: { id: uploadHistoryId },
            data: { status: 'Failed' },
          });
        }
        reject(err);
      });
      })
      .catch(reject);
  });

export const listUploadHistory = async (organizationId) =>
  prisma.uploadHistory.findMany({
    where: {
      branch: {
        organizationId,
      },
    },
    include: { branch: true },
    orderBy: { uploadedAt: 'desc' },
    take: 50,
  });
