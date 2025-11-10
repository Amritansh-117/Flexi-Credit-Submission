# Expense Tracker (MERN)

A full-stack Expense Tracker with JWT auth, allowing users to sign up, log in, and manage their expenses with categories. Built with Node.js/Express, MongoDB/Mongoose, React (Vite), and Axios.

## Features
- User signup and login (hashed passwords with bcrypt)
- JWT-based authentication and protected routes
- CRUD for expenses (title, amount, category, date)
- Per-user data isolation
- Dashboard with total spending summary
- Minimal responsive UI

## Tech Stack
- Backend: Node.js, Express, Mongoose, JWT, bcrypt, CORS, dotenv
- Frontend: React (Vite), React Router, Axios, Context API
- Database: MongoDB

## Folder Structure
```
expense-tracker/
  backend/
  frontend/
  README.md
  .gitignore
```

## Setup Instructions

### Prerequisites
- Node.js >= 18
- MongoDB running locally or a MongoDB Atlas URI

### Backend
```
cd backend
npm install
cp .env.example .env
# Edit .env as needed
npm run dev
```

### Frontend
```
cd frontend
npm install
npm run dev
```

The frontend runs on http://localhost:5173 and connects to the backend at http://localhost:5000.

## Environment Variables (.env)
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/expense_tracker
JWT_SECRET=supersecretjwtkey
```

## API Endpoints
- POST /api/auth/signup
- POST /api/auth/login
- GET /api/expenses
- POST /api/expenses
- PUT /api/expenses/:id
- DELETE /api/expenses/:id

## Screenshots
- Add screenshots in this section

## Notes
- Ensure CORS is enabled on backend and that JWT is stored in localStorage on the client.
- For production, use environment-specific configs and secure JWT handling.
