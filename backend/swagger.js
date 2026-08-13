// swagger.js
const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'My Node.js API',      // اسم پروژه رو عوض کن
      version: '1.0.0',
      description: 'API documentation for my Node.js project',
    },
    servers: [
      { url: 'http://localhost:5000' } // اگر پورت/آدرس فرق داره عوضش کن
    ],
    components: {
      schemas: {
        User: {
          type: 'object',
          properties: {
            _id: { type: 'string', example: '64a...' },
            name: { type: 'string', example: 'Ali' },
            email: { type: 'string', example: 'ali@example.com' },
            // دقت: password رو در خروجی‌ نشان ندهیم، بنابراین در schema عمومی حذفش می‌کنیم.
            role: { type: 'string', example: 'USER' },
            createdAt: { type: 'string', format: 'date-time' },
          },
          required: ['_id', 'name', 'email']
        }
      }
    }
  },
  apis: ['./routes/V1/*.js', './controllers/V1/*.js'] // مسیر فایل‌هایی که docblock هاشون رو می‌نویسی
};

const specs = swaggerJsdoc(options);

module.exports = { swaggerUi, specs };
