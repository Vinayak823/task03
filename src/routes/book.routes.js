const express = require('express');
const router = express.Router();
const bookController = require('../controllers/book.controller');
const validate = require('../middlewares/validate.middleware');
const bookValidation = require('../validations/book.validation');

// GET /api/books - Get all books
router.get('/', bookController.getAllBooks);

// GET /api/books/:id - Get single book
router.get('/:id', bookController.getBookById);

// POST /api/books - Create new book
router.post(
  '/',
  validate(bookValidation.createBook),
  bookController.createBook
);

// PUT /api/books/:id - Update book
router.put(
  '/:id',
  validate(bookValidation.updateBook),
  bookController.updateBook
);

// DELETE /api/books/:id - Delete book
router.delete('/:id', bookController.deleteBook);

module.exports = router;