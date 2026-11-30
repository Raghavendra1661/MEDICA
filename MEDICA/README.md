# MEDICA — MERN Medical Appointment Booking Demo

MEDICA is a portfolio/demo appointment-booking web application built with MongoDB, Express, React and Node.js.

## Features
- Patient registration and login (JWT)
- Doctor directory and specialty search
- Appointment booking with basic slot-conflict checks
- Patient appointment list and cancellation
- Demo doctor seed endpoint
- Responsive frontend

> Demo only. This project is not a real healthcare service. Do not store real patient records, sensitive medical data, or rely on it for medical care. Before production, add appropriate security, privacy, validation, access controls, audit logs, backups, monitoring and legal/compliance review.

## Folder structure
```
medica/
├── frontend/                 # React + Vite
│   ├── src/App.jsx
│   ├── src/main.jsx
│   └── src/style.css
├── backend/                  # Express + MongoDB
│   └── src/
│       ├── middleware/auth.js
│       ├── models/            # User, Doctor, Appointment
│       ├── routes/            # auth, doctors, appointments
│       └── server.js
└── README.md
```

## Local setup
Requirements: Node.js (LTS) and a MongoDB database (local or Atlas).

### 1. Backend
```bash
cd backend
npm install
```
Copy `.env.example` to `.env`, then update `MONGO_URI` and `JWT_SECRET`.
```bash
npm run dev
```
API starts at `http://localhost:5000`.

### 2. Frontend (new terminal)
```bash
cd frontend
npm install
npm run dev
```
Open the Vite URL (normally `http://localhost:5173`).

### 3. Load demo doctors
On the homepage, click **Load demo doctors** when no profiles are listed. This invokes `POST /api/doctors/seed-demo`.

## API routes
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/doctors`
- `POST /api/doctors/seed-demo` (demo seed)
- `POST /api/appointments` (authenticated)
- `GET /api/appointments/mine` (authenticated)
- `PATCH /api/appointments/:id/cancel` (authenticated)

## Deployment overview
- Database: MongoDB Atlas
- Backend: Render, Railway or another Node host
- Frontend: Vercel or Netlify

Set `VITE_API_URL` on the frontend host to the deployed API URL ending in `/api`. Set `MONGO_URI` and a strong `JWT_SECRET` on the backend host. Never commit `.env` files or secrets.
