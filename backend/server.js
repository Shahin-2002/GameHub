const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const app = require('./app');
const { swaggerUi, specs } = require('./swagger');
dotenv.config();

const port = process.env.PORT 
console.log('connecting to', port);


app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs));

(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');

    app.get('/', (req, res) => {
       console.log("Headers:" , req.headers.authorization.split(" ")[1]);
      res.send({
        message: 'Hello, World!',
      });
    })

    app.listen(port, () => {
      console.log(`🚀 Server running on port ${port}`);
    });
  } catch (err) {
    console.error('❌ Database connection error:', err.message);
  }
})();
