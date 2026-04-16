# Portfolio Platform

Minimal full-stack portfolio with:

- `frontend/`: React + Vite + Tailwind CSS
- `backend/`: Express + Mongoose
- `shared/`: shared portfolio template and normalization helpers

## Setup

1. Create `backend/.env` from `backend/.env.example`
2. Set `MONGODB_URI` and `ADMIN_SECRET` in `backend/.env`
3. Install dependencies:

```bash
npm install
```

4. Run the app:

```bash
npm run dev
```

## Scripts

- `npm run dev`: runs frontend and backend together
- `npm run build`: builds the frontend
- `npm run check:backend`: syntax check for the backend
- `npm run start`: starts the backend server

## Deployment

- The backend serves the built frontend from `frontend/dist`
- Build command: `npm install && npm run build`
- Start command: `npm run start`
- Set these environment variables in production:
  - `MONGODB_URI`
  - `ADMIN_SECRET`
  - `CORS_ORIGIN` when the frontend is hosted on a different origin
  - `PORT` if your hosting provider requires it
- If you deploy the frontend separately from the backend, set `VITE_API_URL` in the frontend environment

## Admin Editing

- Open the portfolio in the browser
- Click `Admin`
- Enter the `ADMIN_SECRET`
- Edit profile, sections, entries, links, and quick facts
- Save changes to persist them in MongoDB
