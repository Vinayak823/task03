const db = require('../config/db');

class BookService {
  async getAllBooks() {
    const books = db.getAll();
    return {
      count: books.length,
      books
    };
  }

  async getBookById(id) {
    const book = db.findById(id);
    if (!book) {
      throw new Error('Book not found');
    }
    return book;
  }

  async createBook(bookData) {
    const newBook = db.create(bookData);
    return newBook;
  }

  async updateBook(id, bookData) {
    const book = db.findById(id);
    if (!book) {
      throw new Error('Book not found');
    }

    const updatedBook = db.update(id, bookData);
    return updatedBook;
  }

  async deleteBook(id) {
    const book = db.findById(id);
    if (!book) {
      throw new Error('Book not found');
    }

    const deletedBook = db.delete(id);
    return deletedBook;
  }
}

module.exports = new BookService();