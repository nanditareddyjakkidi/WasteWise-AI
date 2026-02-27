import swaggerJsdoc from 'swagger-jsdoc';

export const swaggerSpec = swaggerJsdoc({
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'WasteWise API',
      version: '1.0.0',
      description: 'AI-powered food waste prediction SaaS backend',
    },
  },
  apis: [],
});
