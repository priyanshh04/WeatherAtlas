using Microsoft.EntityFrameworkCore;

public class WeatherDb(DbContextOptions<WeatherDb> options) : DbContext(options)
{
    public DbSet<Favourite> FavouriteCities => Set<Favourite>();
    public DbSet<SearchEntry> SearchHistories => Set<SearchEntry>();
    public DbSet<Snapshot> WeatherRecords => Set<Snapshot>();
    protected override void OnModelCreating(ModelBuilder model)
    {
        model.Entity<Favourite>().HasIndex(x => x.City).IsUnique();
        model.Entity<Snapshot>().HasIndex(x => x.Query);
    }
}

public class Favourite
{
    public int Id { get; set; }
    public string City { get; set; } = "";
    public string Label { get; set; } = "";
}

public class SearchEntry
{
    public int Id { get; set; }
    public string City { get; set; } = "";
    public DateTime SearchedAt { get; set; }
}

public class Snapshot
{
    public int Id { get; set; }
    public string Query { get; set; } = "";
    public string Payload { get; set; } = "";
    public DateTime SavedAt { get; set; }
}
