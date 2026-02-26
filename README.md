# Eventonica

# 🎯 Project Objective

Eventonica is a full-stack event management application that allows users to create, edit, delete, search, and favorite events stored in a PostgreSQL database.

This project was built using React, Express, and PostgreSQL to practice full CRUD operations, database integration, reducer-based state management, and testing across the frontend and backend.

---

## ✨Features

- View events stored in a PostgreSQL database
- Add new events
- Edit existing events
- Delete events
- Favorite / unfavorite events
- Search events by:
  - Event name
  - Category
  - Date
- Persistent database storage
- Frontend and backend testing
![Untitled design](https://github.com/user-attachments/assets/312fd457-ea70-4cf2-bc43-02e01d54def9)

---

## Technologies Used

### Frontend
- React
- Vite
- SCSS
- useReducer
- useState
- Vitest
- React Testing Library

### Backend
- Node.js
- Express
- PostgreSQL
- Jest

---

### Getting Started
1. Clone the Repository: `https://github.com/sylviajsy/Eventonica.git`
2. Setup Environment Variables
  - Create a .env file using the provided example file:`cp .env.example .env`
  - Update the database credentials inside `.env` if needed.
3. Database Setup (PostgreSQL)
  - Make sure PostgreSQL is installed and running locally.
  - Start PostgreSQL: `brew services start postgresql`
  - Create the project database: `createdb eventonica`
  - Import the database dump file included in this repository: `psql eventonica < db.sql`
  - Verify the tables were created:`psql eventonica`
4. Set Up the Backend
  - `cd server`
  - `npm install`
  -  Start the backend server: `npm run dev`
  - The backend should run on: `http://localhost:8080`
5. Set Up the Frontend
  - `cd client`
  - `npm install`
  -  Start the backend server: `npm run dev`
  - The backend should run on: `http://localhost:5173`
6. Run Tests
- Frontend Tests (Vitest)
  - `cd client`
  - `npm run test`
- Backend Tests (Jest)
  - `cd server`
  - `npm test` 

---

### Nice to have
- User may be prompted with string auto-completion in search bar or from search bar dropdown with result of event names based on input string value in relation to event names.
- AI-generated event category or descriptions.
- Event sorting options (favorites first or upcoming events).
- Calendar view integration.
