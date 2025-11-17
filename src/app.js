const express = require('express');
const bookRoutes = require('./routes/book.routes');
const errorHandler = require('./middlewares/errorHandler.middleware');

const app = express();

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Welcome to Book API',
    version: process.env.API_VERSION || 'v1',
    endpoints: {
      books: '/api/books'
    }
  });
});

app.use('/api/books', bookRoutes);

// Error Handler (Must be last)
app.use(errorHandler);

module.exports = app;