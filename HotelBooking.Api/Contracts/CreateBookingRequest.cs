using System.ComponentModel.DataAnnotations;

namespace HotelBooking.Api.Contracts;

public sealed class CreateBookingRequest
{
    [Required]
    [StringLength(80, MinimumLength = 1)]
    public string Guest { get; init; } = string.Empty;

    [Range(1, 20)]
    public int Room { get; init; }

    public DateOnly CheckIn { get; init; }
    public DateOnly CheckOut { get; init; }
}
