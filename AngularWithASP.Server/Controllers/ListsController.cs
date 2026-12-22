using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

public record CityRequest([Required, StringLength(80, MinimumLength=2)] string City);
public record RenameRequest([Required, StringLength(80)] string Label);

[ApiController, Route("api")]
public class ListsController(WeatherDb db) : ControllerBase
{
    [HttpGet("favourites")]
    public Task<List<Favourite>> Favourites() => db.FavouriteCities.OrderBy(x => x.Label).ToListAsync();

    [HttpPost("favourites")]
    public async Task<IActionResult> Add(CityRequest input)
    {
        var city = input.City.Trim();
        if (city.Length < 2) return BadRequest();
        var item = new Favourite { City = city.ToUpperInvariant(), Label = city };
        db.FavouriteCities.Add(item);
        try { await db.SaveChangesAsync(); }
        catch (DbUpdateException e) when (e.InnerException is Microsoft.Data.Sqlite.SqliteException { SqliteExtendedErrorCode: 2067 })
        { return Conflict("Already saved in favourites."); }
        return StatusCode(201, item);
    }

    [HttpPut("favourites/{id:int}")]
    public async Task<IActionResult> Rename(int id, RenameRequest input)
    {
        var item = await db.FavouriteCities.FindAsync(id);
        if (item == null) return NotFound();
        item.Label = input.Label.Trim();
        await db.SaveChangesAsync();
        return Ok(item);
    }

    [HttpDelete("favourites/{id:int}")]
    public async Task<IActionResult> Remove(int id) =>
        await db.FavouriteCities.Where(x => x.Id == id).ExecuteDeleteAsync() == 0 ? NotFound() : NoContent();

    [HttpGet("history")]
    public Task<List<SearchEntry>> History() =>
        db.SearchHistories.OrderByDescending(x => x.Id).Take(20).ToListAsync();

    [HttpPost("history")]
    public async Task<IActionResult> Log(CityRequest input)
    {
        if (input.City.Trim().Length < 2) return BadRequest();
        var row = new SearchEntry { City = input.City.Trim(), SearchedAt = DateTime.UtcNow };
        db.SearchHistories.Add(row);
        await db.SaveChangesAsync();
        return StatusCode(201, row);
    }

    [HttpDelete("history/{id:int}")]
    public async Task<IActionResult> Delete(int id) =>
        await db.SearchHistories.Where(x => x.Id == id).ExecuteDeleteAsync() == 0 ? NotFound() : NoContent();

    [HttpDelete("history")]
    public async Task<IActionResult> Clear()
    {
        await db.SearchHistories.ExecuteDeleteAsync();
        return NoContent();
    }
}
