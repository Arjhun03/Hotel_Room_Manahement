import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Booking {
  id: number;
  guest: string;
  room: number;
  checkIn: string;
  checkOut: string;
  status: 'Booked' | 'Cancelled';
  createdAt: string;
}

export interface CreateBooking {
  guest: string;
  room: number;
  checkIn: string;
  checkOut: string;
}

@Injectable({ providedIn: 'root' })
export class BookingService {
  private readonly http = inject(HttpClient);
  private readonly api = 'http://localhost:5000/api/bookings';

  getAll(): Observable<Booking[]> {
    return this.http.get<Booking[]>(this.api);
  }

  create(request: CreateBooking): Observable<Booking> {
    return this.http.post<Booking>(this.api, request);
  }

  cancel(id: number): Observable<Booking> {
    return this.http.patch<Booking>(this.api + '/' + id + '/cancel', {});
  }
}
