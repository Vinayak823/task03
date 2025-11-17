// For now, we're using in-memory storage
// Later, you can add MongoDB, PostgreSQL, etc. here

class Database {
  constructor() {
    this.books = [
      { id: 1, title: "To Kill a Mockingbird", author: "Harper Lee" },
      { id: 2, title: "1984", author: "George Orwell" },
      { id: 3, title: "The Great Gatsby", author: "F. Scott Fitzgerald" }
    ];
    this.nextId = 4;
  }

  getAll() {
    return this.books;
  }

  findById(id) {
    return this.books.find(book => book.id === parseInt(id));
  }

  create(bookData) {
    const newBook = {
      id: this.nextId++,
      ...bookData
    };
    this.books.push(newBook);
    return newBook;
  }

  update(id, bookData) {
    const index = this.books.findIndex(book => book.id === parseInt(id));
    if (index === -1) return null;

    this.books[index] = {
      ...this.books[index],
      ...bookData
    };
    return this.books[index];
  }

  delete(id) {
    const index = this.books.findIndex(book => book.id === parseInt(id));
    if (index === -1) return null;

    const deletedBook = this.books.splice(index, 1)[0];
    return deletedBook;
  }
}

module.exports = new Database();