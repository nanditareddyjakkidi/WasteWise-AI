import { Queue } from 'bullmq';
import { redis } from '../config/redis.js';

export const forecastQueue = new Queue('forecast-jobs', { connection: redis });
