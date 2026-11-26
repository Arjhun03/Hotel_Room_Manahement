const bookingModel = require('../models/bookingModel');

function isValidDate(value) {
  if (typeof value !== 'string' || !/^\\d{4}-\\d{2}-\\d{2}$/.test(value)) return false;
  const date = new Date(value + 'T00:00:00.000Z');
  return !Number.isNaN(date.valueOf()) && date.toISOString().slice(0, 10) === value;
}

function list(_req, res) {
  res.json(bookingModel.getAll());
}

function create(req, res) {
  const guest = typeof req.body.guest === 'string' ? req.body.guest.trim() : '';
  const room = Number(req.body.room);
  const { checkIn, checkOut } = req.body;
  if (!guest || guest.length > 80 || !Number.isInteger(room) || room < 1 || room > 20 ||
      !isValidDate(checkIn) || !isValidDate(checkOut) || checkOut <= checkIn) {
    return res.status(400).json({ error: 'Enter a guest name, room (1-20), and valid check-in/check-out dates.' });
  }

  const booking = bookingModel.create({ guest, room, checkIn, checkOut });
  if (!booking) return res.status(409).json({ error: 'That room is already booked for part of those dates.' });
  return res.status(201).json(booking);
}

function cancel(req, res) {
  const booking = bookingModel.cancel(req.params.id);
  if (!booking) return res.status(404).json({ error: 'Booking not found.' });
  return res.json(booking);
}

module.exports = { list, create, cancel };
