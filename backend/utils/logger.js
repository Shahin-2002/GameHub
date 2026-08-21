const pino = require('pino');
const path = require('path');
const fs = require('fs');

const isProduction = process.env.NODE_ENV === 'production';
const logsDir = path.join(__dirname, '..', 'logs');

// اطمینان از وجود پوشه logs
if (!fs.existsSync(logsDir)) {
  fs.mkdirSync(logsDir, { recursive: true });
}

// تعریف مقصدهای مختلف برای لاگ (ترمینال + فایل‌های چرخشی)
const targets = [
  // ۱. نمایش در کنسول با فرمت رنگی و زیبا
  {
    target: 'pino-pretty',
    level: process.env.LOG_LEVEL || (isProduction ? 'info' : 'debug'),
    options: {
      colorize: true,
      translateTime: 'yyyy-mm-dd HH:MM:ss',
      ignore: 'pid,hostname',
    },
  },
  // ۲. ذخیره تمام لاگ‌ها در فایل همراه با چرخش روزانه
  {
    target: 'pino-roll',
    level: 'info',
    options: {
      file: path.join(logsDir, 'app'),
      frequency: 'daily', // ایجاد فایل مجزا برای هر روز (مانند app.2026-08-18.log)
      size: '10m',       // حداکثر سایز هر فایل قبل از تقسیم
      mkdir: true,
      limit: {
        count: 14,       // نگهداری فایل‌های لاگ تا ۱۴ روز قبل
      },
    },
  },
  // ۳. فایل اختصاصی برای خطاها (Error Log)
  {
    target: 'pino-roll',
    level: 'error',
    options: {
      file: path.join(logsDir, 'error'),
      frequency: 'daily',
      size: '10m',
      mkdir: true,
      limit: {
        count: 30,       // نگهداری فایل‌های خطا تا ۳۰ روز
      },
    },
  },
];

const transport = pino.transport({ targets });

const logger = pino(
  {
    level: process.env.LOG_LEVEL || (isProduction ? 'info' : 'debug'),
    redact: {
      paths: [
        'req.headers.authorization',
        'req.headers.cookie',
        'body.password',
        'body.token',
        'body.confirmPassword',
        'password',
        'token',
      ],
      censor: '[REDACTED]',
    },
    timestamp: pino.stdTimeFunctions.isoTime,
  },
  transport
);

module.exports = logger;
