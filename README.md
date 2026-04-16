# TripSphere

TripSphere is a full-stack India travel booking project built with:

- `frontend`: React + Vite
- `backend`: Node.js + Express + MongoDB

## Current Product Scope

- India-only travel experience
- 18 curated destination cards with proper images and clickable details
- hotel, flight, tour, guide, transport, and payment flows
- smart search and filtering
- admin dashboard for revenue, packages, and bookings

## Project Structure

```text
Tripsphere/
  backend/
  frontend/
```

## Backend Setup

```bash
cd backend
npm install
npm run dev
```

### Seed Core Data

```bash
npm run seed:destinations
npm run seed:modules
npm run seed:flights
```

Or seed everything:

```bash
npm run seed:all
```

## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The Vite dev server proxies `/api` requests to `http://localhost:5000`.

## Health Check

Once the backend is running:

```bash
GET /api/health
```

## Notes

- Destination data now supports richer content such as `rating`, `bestTime`, `highlights`, and `quickInfo`.
- If the database has fewer than 15 destinations, the frontend automatically falls back to the curated India destination list.
