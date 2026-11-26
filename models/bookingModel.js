const { randomUUID } = require('node:crypto');
const db = require('../config/database');

const listBookings = db.prepare(`
  SELECT id, guest, room, check_in AS checkIn, check_out AS checkOut,
         status, created_at AS createdAt
  FROM bookings
  ORDER BY check_in ASC, created_at DESC
`);
const findRoomConflict = db.prepare(`
  SELECT id FROM bookings
  WHERE room = ? AND status = 'Booked' AND check_in < ? AND check_out > ?
  LIMIT 1
`);
const insertBooking = db.prepare(
  'INSERT INTO bookings (id, guest, room, check_in, check_out) VALUES (?, ?, ?, ?, ?)'
);
const findBooking = db.prepare(`
  SELECT id, guest, room, check_in AS checkIn, check_out AS checkOut,
         status, created_at AS createdAt
  FROM bookings WHERE id = ?
`);
const cancelBooking = db.prepare("UPDATE bookings SET status = 'Cancelled' WHERE id = ?");

function getAll() {
  return listBookings.all();
}

function create({ guest, room, checkIn, checkOut }) {
  if (findRoomConflict.get(room, checkOut, checkIn)) return null;
  const id = randomUUID();
  insertBooking.run(id, guest, room, checkIn, checkOut);
  return findBooking.get(id);
}

function cancel(id) {
  const result = cancelBooking.run(id);
  return result.changes ? findBooking.get(id) : null;
}

module.exports = { getAll, create, cancel };
