namespace HotelBooking.Api.Models;

public sealed class Booking
{
    public int Id { get; set; }
    public string Guest { get; set; } = string.Empty;
    public int Room { get; set; }
    public DateOnly CheckIn { get; set; }
    public DateOnly CheckOut { get; set; }
    public string Status { get; set; } = "Booked";
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}
