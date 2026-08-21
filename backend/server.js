const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const logger = require('./utils/logger');
const app = require('./app');
const { swaggerUi, specs } = require('./swagger');

const port = process.env.PORT || 4000;

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs));

(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    logger.info('Connected to MongoDB database');

    app.get('/', (req, res) => {
      res.send({
        message: 'Hello, World!',
      });
    });

    app.listen(port, () => {
      logger.info(`Server running on port ${port}`);
    });
  } catch (err) {
    logger.error({ err }, `Database connection error: ${err.message}`);
    process.exit(1);
  }
})();
