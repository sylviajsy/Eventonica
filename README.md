**How to Test**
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
