A clean, scalable, and maintainable Node.js + Express API for managing books, built using a multi-layered architecture with controllers, services, validations, middlewares, and a mock in-memory database.

🚀 Features

✔️ RESTful API structure

✔️ MVC + Service Architecture

✔️ Input validation using Joi

✔️ Centralized error handling

✔️ Reusable utility functions

✔️ Clean project structure

✔️ Environment variable support

✔️ In-memory database (extendable to MongoDB/PostgreSQL)

🏗️ Project Structure
book-api/
│
├── src/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── book.controller.js
│   ├── services/
│   │   └── book.service.js
│   ├── models/
│   │   └── book.model.js
│   ├── routes/
│   │   └── book.routes.js
│   ├── middlewares/
│   │   ├── errorHandler.middleware.js
│   │   └── validate.middleware.js
│   ├── utils/
│   │   └── apiResponse.js
│   ├── constants/
│   │   └── httpStatus.js
│   ├── validations/
│   │   └── book.validation.js
│   ├── app.js
│   └── server.js
│
├── .env
├── .env.example
├── .gitignore
├── package.json
└── README.md

⚙️ Tech Stack

Node.js

Express

Joi (validation)

dotenv

nodemon (dev)

🛠️ Installation & Setup
1️⃣ Clone the repository
git clone <your-repo-url>
cd book-api

2️⃣ Install dependencies
npm install

3️⃣ Create .env file
PORT=3000
NODE_ENV=development
APP_NAME=Book API
API_VERSION=v1

4️⃣ Start the server
Development Mode:
npm run dev

Production Mode:
npm start

📡 API Endpoints
🔹 Base URL
http://localhost:3000/api/books

📘 Books Endpoint
1. Get all books
GET /api/books

2. Get a single book
GET /api/books/:id

3. Create a new book
POST /api/books


Body Example:

{
  "title": "The Alchemist",
  "author": "Paulo Coelho"
}

4. Update a book
PUT /api/books/:id

5. Delete a book
DELETE /api/books/:id

🏛️ Architecture Overview
✔️ server.js

Starts the server

✔️ app.js

Configures Express, middleware, and routes

✔️ routes/

Defines API endpoints

✔️ controllers/

Handles request/response logic

✔️ services/

Contains internal business logic

✔️ models/

Defines data structure

✔️ validations/

Input validation using Joi

✔️ middlewares/

Error handler

Validation handler

✔️ utils/

Reusable response formatter

✔️ config/

Mock database (extend to MongoDB)

🧪 Validation Examples

If required fields are missing, API returns:

{
  "success": false,
  "message": "Validation failed",
  "errors": [
    "Title is required",
    "Author is required"
  ]
}

🚦 Error Handling

Handled globally via:

src/middlewares/errorHandler.middleware.js


Example error response:

{
  "success": false,
  "message": "Book not found"
}
# task03
