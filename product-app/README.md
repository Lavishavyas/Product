# Product UI (React + Node.js)
This project is a complete frontend + backend implementing:
- Server-side sorting (brand, price), filtering (brand, category, price range), pagination
- CRUD operations (add, edit, delete)
- Responsive UI with hover effects and modals
- Uses an in-memory dummy DB (no external database required)

## Run
1. Backend:
   ```
   cd backend
   npm install
   npm start
   ```
   Backend runs on http://localhost:4000

2. Frontend:
   ```
   cd frontend
   npm install
   npm run dev
   ```
   Frontend runs on http://localhost:5173 (Vite default)

The frontend expects the backend at http://localhost:4000 by default. You can change VITE_API_URL in .env if needed.
