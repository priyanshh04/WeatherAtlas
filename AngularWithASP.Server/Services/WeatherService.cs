using System.Text.Json;
using static System.FormattableString;

public record Day(string Date, double High, double Low, double Mean, int Code);
public record Report(string City, string Location, string LocalTime, string Zone,
    double Temperature, int Humidity, double Wind, int Code, Day[] Days, DateTime FetchedAt, bool Cached);

public class WeatherService(HttpClient client)
{
    public async Task<Report?> Get(string city, CancellationToken token)
    {
        var geo = await client.GetFromJsonAsync<JsonElement>(
            "https://geocoding-api.open-meteo.com/v1/search?count=1&language=en&name=" +
            Uri.EscapeDataString(city), token);
        if (!geo.TryGetProperty("results", out var results) || results.GetArrayLength() == 0)
            return null;

        var place = results[0];
        var lat = place.GetProperty("latitude").GetDouble();
        var lon = place.GetProperty("longitude").GetDouble();
        var location = string.Join(", ", new[]{"name","admin1","country"}
            .Select(key => place.TryGetProperty(key, out var value) ? value.GetString() : null)
            .Where(x => !string.IsNullOrEmpty(x)).Distinct());
        var url = Invariant($"https://api.open-meteo.com/v1/forecast?latitude={lat}&longitude={lon}") +
            "&timezone=auto&forecast_days=5&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code" +
            "&daily=temperature_2m_max,temperature_2m_min,temperature_2m_mean,weather_code";
        var response = await client.GetFromJsonAsync<JsonElement>(url, token);
        var now = response.GetProperty("current");
        var daily = response.GetProperty("daily");
        var days = Enumerable.Range(0, 5).Select(i => new Day(
            daily.GetProperty("time")[i].GetString()!,
            daily.GetProperty("temperature_2m_max")[i].GetDouble(),
            daily.GetProperty("temperature_2m_min")[i].GetDouble(),
            daily.GetProperty("temperature_2m_mean")[i].GetDouble(),
            daily.GetProperty("weather_code")[i].GetInt32())).ToArray();
        return new Report(city, location, now.GetProperty("time").GetString()!,
            response.GetProperty("timezone").GetString()!, now.GetProperty("temperature_2m").GetDouble(),
            now.GetProperty("relative_humidity_2m").GetInt32(), now.GetProperty("wind_speed_10m").GetDouble(),
            now.GetProperty("weather_code").GetInt32(), days, DateTime.UtcNow, false);
    }
}
