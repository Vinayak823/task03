const bookService = require('../services/book.service');
const { successResponse, errorResponse } = require('../utils/apiResponse');
const { HTTP_STATUS } = require('../constants/httpStatus');

class BookController {
  async getAllBooks(req, res, next) {
    try {
      const result = await bookService.getAllBooks();
      return successResponse(res, result, 'Books retrieved successfully');
    } catch (error) {
      next(error);
    }
  }

  async getBookById(req, res, next) {
    try {
      const book = await bookService.getBookById(req.params.id);
      return successResponse(res, book, 'Book retrieved successfully');
    } catch (error) {
      next(error);
    }
  }

  async createBook(req, res, next) {
    try {
      const newBook = await bookService.createBook(req.body);
      return successResponse(
        res,
        newBook,
        'Book created successfully',
        HTTP_STATUS.CREATED
      );
    } catch (error) {
      next(error);
    }
  }

  async updateBook(req, res, next) {
    try {
      const updatedBook = await bookService.updateBook(
        req.params.id,
        req.body
      );
      return successResponse(res, updatedBook, 'Book updated successfully');
    } catch (error) {
      next(error);
    }
  }

  async deleteBook(req, res, next) {
    try {
      const deletedBook = await bookService.deleteBook(req.params.id);
      return successResponse(res, deletedBook, 'Book deleted successfully');
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new BookController();