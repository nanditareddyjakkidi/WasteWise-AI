import { env } from '../config/env.js';

export const callForecastService = async (payload) => {
  const response = await fetch(`${env.aiServiceUrl}/forecast`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error('AI service unavailable');
  }

  return response.json();
};
