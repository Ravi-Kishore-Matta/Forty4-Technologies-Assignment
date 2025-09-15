# User Management Dashboard

This is a full-stack sample project (minimal) that contains:

- backend/ : Node.js + Express + Sequelize (SQLite)
- frontend/: React (create-react-app style structure)

## Setup

### Backend
1. Open terminal:
   ```
   cd backend
   npm install
   npm run dev
   ```
   The server will run on port 5000 by default and use a local SQLite file `backend/database.sqlite`.

### Frontend
1. Open another terminal:
   ```
   cd frontend
   npm install
   npm start
   ```
   The React app runs on http://localhost:3000 and talks to the backend at http://localhost:5000/api.

## Notes
- The backend uses Sequelize + SQLite (no external DB needed).
- Server-side validation is performed for required fields and email format.
- The code is minimal and intended for the assignment; feel free to enhance styling and add features.
