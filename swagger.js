const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Movies API',
      version: '1.0.0',
      description: 'REST API for managing movies'
    },
    servers: [
      { url: 'http://localhost:3000' },
      { url: 'cse340-project2-c73g.onrender.com' }
    ]
  },
  apis: ['./routes/*.js']
};

module.exports = swaggerJsdoc(options);