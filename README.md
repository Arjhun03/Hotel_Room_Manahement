# Staywell Hotel Booking Manager

A minimal hotel room booking app with an Express backend, responsive browser UI, and local SQLite database.

## Folder structure

```text
Hotel_Room_Manahement/
├── config/database.js
├── controllers/bookingController.js
├── data/hotel.db (created automatically on first run)
├── models/bookingModel.js
├── public/ (frontend)
├── routes/bookingRoutes.js
├── .gitignore
├── package.json
└── server.js
```

## Run

Requires Node.js 20 or newer.

```bash
npm install
npm start
```

Open http://localhost:3000. SQLite creates `data/hotel.db` automatically and keeps bookings between restarts.

## API

- `GET /api/bookings` — list bookings.
- `POST /api/bookings` — create a booking with `guest`, `room`, `checkIn`, and `checkOut`.
- `PATCH /api/bookings/:id/cancel` — cancel a booking.
