import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Booking, BookingService } from './services/booking.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  private readonly bookingService = inject(BookingService);

  bookings: Booking[] = [];
  guest = '';
  room = 1;
  checkIn = this.today;
  checkOut = this.tomorrow;
  error = '';
  saving = false;

  get today(): string {
    const now = new Date();
    return new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  }

  get tomorrow(): string {
    const date = new Date(this.today + 'T00:00:00');
    date.setDate(date.getDate() + 1);
    return date.toISOString().slice(0, 10);
  }

  get arrivals(): number {
    return this.bookings.filter((booking) => booking.status === 'Booked' && booking.checkIn === this.today).length;
  }

  get departures(): number {
    return this.bookings.filter((booking) => booking.status === 'Booked' && booking.checkOut === this.today).length;
  }

  get occupied(): number {
    return this.bookings.filter((booking) =>
      booking.status === 'Booked' && booking.checkIn <= this.today && booking.checkOut > this.today
    ).length;
  }

  ngOnInit(): void {
    this.loadBookings();
  }

  loadBookings(): void {
    this.bookingService.getAll().subscribe({
      next: (bookings) => this.bookings = bookings,
      error: () => this.error = 'Could not connect to the booking API. Start the backend and try again.'
    });
  }

  createBooking(): void {
    this.error = '';
    this.saving = true;
    this.bookingService.create({
      guest: this.guest.trim(),
      room: Number(this.room),
      checkIn: this.checkIn,
      checkOut: this.checkOut
    }).subscribe({
      next: () => {
        this.guest = '';
        this.room = 1;
        this.checkIn = this.today;
        this.checkOut = this.tomorrow;
        this.saving = false;
        this.loadBookings();
      },
      error: (response) => {
        this.error = response.error?.error ?? 'Could not create booking.';
        this.saving = false;
      }
    });
  }

  cancelBooking(id: number): void {
    this.error = '';
    this.bookingService.cancel(id).subscribe({
      next: () => this.loadBookings(),
      error: (response) => this.error = response.error?.error ?? 'Could not cancel booking.'
    });
  }

  formatDate(value: string): string {
    return new Date(value + 'T00:00:00').toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  }
}
