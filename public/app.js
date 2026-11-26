const form = document.querySelector('#booking-form');
const list = document.querySelector('#booking-list');
const errorBox = document.querySelector('#form-error');
const roomSelect = document.querySelector('#room');
const today = new Date();
const localDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);

for (let room = 1; room <= 20; room += 1) {
  const option = document.createElement('option');
  option.value = room;
  option.textContent = 'Room ' + String(room).padStart(2, '0');
  roomSelect.append(option);
}

const checkIn = document.querySelector('#checkIn');
const checkOut = document.querySelector('#checkOut');
checkIn.min = localDate;
checkOut.min = localDate;
checkIn.addEventListener('change', () => { checkOut.min = checkIn.value || localDate; });

function dateLabel(value) {
  return new Date(value + 'T00:00:00').toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}

function cell(row, text, className) {
  const td = document.createElement('td');
  td.textContent = text;
  if (className) td.className = className;
  row.append(td);
  return td;
}

async function loadBookings() {
  const response = await fetch('/api/bookings');
  if (!response.ok) throw new Error('Could not load bookings.');
  const bookings = await response.json();
  const active = bookings.filter((item) => item.status === 'Booked');
  document.querySelector('#arrivals').textContent = active.filter((item) => item.checkIn === localDate).length;
  document.querySelector('#departures').textContent = active.filter((item) => item.checkOut === localDate).length;
  document.querySelector('#occupied').textContent = active.filter((item) => item.checkIn <= localDate && item.checkOut > localDate).length;
  document.querySelector('#booking-count').textContent = bookings.length + (bookings.length === 1 ? ' booking' : ' bookings');
  list.replaceChildren();
  if (!bookings.length) {
    const row = document.createElement('tr');
    const td = cell(row, 'No bookings yet. Add your first guest to get started.', 'empty');
    td.colSpan = 5;
    list.append(row);
    return;
  }
  bookings.slice().reverse().slice(0, 8).forEach((booking) => {
    const row = document.createElement('tr');
    cell(row, booking.guest, 'guest');
    cell(row, 'Room ' + String(booking.room).padStart(2, '0'), 'room');
    cell(row, dateLabel(booking.checkIn) + ' – ' + dateLabel(booking.checkOut));
    const status = cell(row, '', '');
    const badge = document.createElement('span');
    badge.className = 'badge' + (booking.status === 'Cancelled' ? ' cancelled' : '');
    badge.textContent = booking.status;
    status.append(badge);
    const action = cell(row, '');
    if (booking.status === 'Booked') {
      const button = document.createElement('button');
      button.className = 'cancel';
      button.type = 'button';
      button.textContent = 'Cancel';
      button.addEventListener('click', () => cancelBooking(booking.id));
      action.append(button);
    }
    list.append(row);
  });
}

async function cancelBooking(id) {
  try {
    const response = await fetch('/api/bookings/' + encodeURIComponent(id) + '/cancel', { method: 'PATCH' });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || 'Could not cancel booking.');
    await loadBookings();
  } catch (error) {
    errorBox.textContent = error.message;
  }
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  errorBox.textContent = '';
  const button = document.querySelector('#submit');
  button.disabled = true;
  try {
    const response = await fetch('/api/bookings', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.fromEntries(new FormData(form)))
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || 'Could not create booking.');
    form.reset();
    checkIn.min = localDate;
    checkOut.min = localDate;
    await loadBookings();
  } catch (error) {
    errorBox.textContent = error.message;
  } finally {
    button.disabled = false;
  }
});

loadBookings().catch((error) => {
  list.replaceChildren();
  const row = document.createElement('tr');
  const td = cell(row, error.message, 'empty');
  td.colSpan = 5;
  list.append(row);
});
