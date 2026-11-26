using HotelBooking.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace HotelBooking.Api.Data;

public sealed class HotelDbContext(DbContextOptions<HotelDbContext> options) : DbContext(options)
{
    public DbSet<Booking> Bookings => Set<Booking>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Booking>(entity =>
        {
            entity.HasKey(booking => booking.Id);
            entity.Property(booking => booking.Guest).HasMaxLength(80).IsRequired();
            entity.Property(booking => booking.Status).HasMaxLength(20).IsRequired();
            entity.HasIndex(booking => new { booking.Room, booking.CheckIn, booking.CheckOut });
        });
    }
}
