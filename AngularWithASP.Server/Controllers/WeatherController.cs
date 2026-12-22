using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Text.Json;

[ApiController, Route("api/weather")]
public class WeatherController(WeatherDb db, WeatherService weather) : ControllerBase
{
    [HttpGet, HttpGet("forecast")]
    public async Task<IActionResult> Get(string city, CancellationToken token)
    {
        city = city.Trim();
        if (city.Length is < 2 or > 80) return BadRequest("Enter a city with 2 to 80 characters.");
        string key = city.ToUpperInvariant();
        Report? report;
        try
        {
            report = await weather.Get(city, token);
            if (report == null) return NotFound("No matching city. Try another spelling.");
        }
        catch (Exception ex) when (!token.IsCancellationRequested &&
            ex is HttpRequestException or OperationCanceledException or JsonException or
            KeyNotFoundException or InvalidOperationException or IndexOutOfRangeException or FormatException)
        {
            var saved = await db.WeatherRecords.Where(x => x.Query == key)
                .OrderByDescending(x => x.Id).FirstOrDefaultAsync(token);
            if (saved == null) return StatusCode(503, "Weather service unavailable. Try again shortly.");
            return Ok(JsonSerializer.Deserialize<Report>(saved.Payload)! with { Cached = true });
        }
        db.WeatherRecords.Add(new Snapshot { Query = key, SavedAt = report.FetchedAt,
            Payload = JsonSerializer.Serialize(report) });
        await db.SaveChangesAsync(token);
        return Ok(report);
    }
}
