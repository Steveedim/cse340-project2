const express = require('express');
const cors = require('cors');
require('dotenv').config();
const app = express();
const { initDb } = require('./database/connect');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./swagger');

app.use(cors());
app.use(express.json());

app.use('/api-docs', (req, res, next) => {
  swaggerSpec.servers = [
    { url: `${req.protocol}://${req.get('host')}` }
  ];
  next();
}, swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use('/movies', require('./routes/movies'));
app.use('/actors', require('./routes/actors'));

app.get('/', (req, res) => {
  res.send('Hello world');
});

// 404 handler for unmatched routes
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong on the server' });
});

const port = process.env.PORT || 3000;

initDb((err) => {
  if (err) {
    console.log(err);
  } else {
    app.listen(port, () => {
      console.log(`Connected to DB and listening on port ${port}`);
    });
  }
});