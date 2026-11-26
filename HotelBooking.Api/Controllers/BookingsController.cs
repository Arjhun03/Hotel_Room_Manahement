using HotelBooking.Api.Contracts;
using HotelBooking.Api.Data;
using HotelBooking.Api.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace HotelBooking.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public sealed class BookingsController(HotelDbContext db) : ControllerBase
{
    [HttpGet]
    public async Task<ActionResult<IEnumerable<Booking>>> GetAll()
    {
        var bookings = await db.Bookings
            .AsNoTracking()
            .OrderBy(booking => booking.CheckIn)
            .ToListAsync();

        return Ok(bookings);
    }

    [HttpPost]
    public async Task<IActionResult> Create(CreateBookingRequest request)
    {
        if (request.CheckOut <= request.CheckIn)
            return BadRequest(new { error = "Check-out must be after check-in." });

        var guest = request.Guest.Trim();
        if (guest.Length == 0)
            return BadRequest(new { error = "Guest name is required." });

        var conflict = await db.Bookings.AnyAsync(booking =>
            booking.Room == request.Room &&
            booking.Status == "Booked" &&
            booking.CheckIn < request.CheckOut &&
            booking.CheckOut > request.CheckIn);

        if (conflict)
            return Conflict(new { error = "That room is already booked for part of those dates." });

        var booking = new Booking
        {
            Guest = guest,
            Room = request.Room,
            CheckIn = request.CheckIn,
            CheckOut = request.CheckOut
        };

        db.Bookings.Add(booking);
        await db.SaveChangesAsync();

        return CreatedAtAction(nameof(GetAll), new { id = booking.Id }, booking);
    }

    [HttpPatch("{id:int}/cancel")]
    public async Task<IActionResult> Cancel(int id)
    {
        var booking = await db.Bookings.FindAsync(id);
        if (booking is null)
            return NotFound(new { error = "Booking not found." });

        booking.Status = "Cancelled";
        await db.SaveChangesAsync();

        return Ok(booking);
    }
}
