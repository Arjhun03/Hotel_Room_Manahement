# Hotel Room Management

A minimal hotel booking app with an Angular and TypeScript frontend, an ASP.NET Core C# API, and SQLite persistence.

## Structure

- HotelBooking.Api — ASP.NET Core API and SQLite database.
- HotelBooking.Client — Angular frontend.

## Requirements

- .NET 10 SDK
- Node.js 20.19 or newer, and npm

## Run the backend

From the repository root:

    cd HotelBooking.Api
    dotnet run --urls http://localhost:5000

The API creates HotelBooking.Api/hotel.db automatically on first run.

## Run the frontend

In another terminal, from the repository root:

    cd HotelBooking.Client
    npm install
    npm start

Open http://localhost:4200.

## API

- GET /api/bookings — list bookings.
- POST /api/bookings — create a booking with guest, room, checkIn, and checkOut.
- PATCH /api/bookings/{id}/cancel — cancel a booking.

Room dates are checked for overlaps before a booking is saved.
