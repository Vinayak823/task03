// This defines the structure of a Book
// When using a real database, this would be your Mongoose/Prisma schema

class Book {
  constructor(id, title, author) {
    this.id = id;
    this.title = title;
    this.author = author;
    this.createdAt = new Date();
    this.updatedAt = new Date();
  }

  static validate(data) {
    const errors = [];

    if (!data.title || data.title.trim().length === 0) {
      errors.push('Title is required');
    }

    if (!data.author || data.author.trim().length === 0) {
      errors.push('Author is required');
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }
}

module.exports = Book;