# Product Review

A simple fullstack application where users can view products and submit reviews.  
Built with a React frontend and an Express backend with in-memory data storage.

## Tech Stack

### Frontend

- React (Vite)
- Context API for state management
- Fetch API for backend communication

### Backend

- Node.js + Express
- CORS enabled
- In-memory data (no database)
- Jest + Supertest for API testing

## Project Structure

```
.
├── backend
│   ├── server.js
│   ├── package.json
│   └── tests
│       └── product.test.js
└── frontend
    ├── src
    │   ├── App.jsx
    │   ├── ProductList.jsx
    │   ├── context/
    │   │   ├── ProductContext.js
    │   │   └── ProductProvider.jsx
    │   └── main.jsx
    └── package.json
```

## Installation

Clone the repository:

```bash
git clone <repo-url>
cd product-review-app
```

### Backend

```bash
cd backend
npm install
```

### Frontend

```bash
cd ../frontend
npm install
```

## Running the Application

### Backend

```bash
cd backend
npm start
```

Runs on: `http://localhost:3001`

### Frontend

```bash
cd frontend
npm run dev
```

Runs on: `http://localhost:5173`

## API Endpoints

### GET /products

Returns all products.

### POST /products/:id/reviews

Adds a new review.

Body example:

```json
{
  "reviewer": "John",
  "rating": 5,
  "comment": "Great product!"
}
```

## Tests

Backend tests use Jest + Supertest.

Run tests:

```bash
cd backend
npm test
```

## Notes

- Data resets when server restarts (in-memory).
- CORS enabled to allow frontend → backend communication.

## License

MIT
