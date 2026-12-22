# Weather Atlas • AngularWithASP

A local, single-user classroom solution for Visual Studio 2026. This is a complete replacement copy of the weather sample. Extract into a fresh path such as D:\Projects\Weather. Keep your original folder separate. Do not append these files to the old classes.

## Run on Windows

Install .NET 10 SDK, Node 22.12+ (22.x) or Node 24 with npm. Internet is needed for package restore and live weather. Stop older processes for this project with Ctrl+C before starting, especially the old sample listening on 7045.

Open AngularWithASP.slnx via File > Open > Project/Solution. Use View > Terminal from the extracted solution directory and run .\Start.cmd or double-click Start.cmd in Explorer. It installs missing Angular dependencies, builds C#, starts the HTTPS API in another window and runs Angular. Open http://127.0.0.1:4200/ after compilation. Refresh if the API was still starting. Stop both windows with Ctrl+C. Avoid starting F5 at the same time.

Alternatively run these in two separate PowerShell terminals from the folder containing AngularWithASP.slnx.

Terminal 1
```powershell
cd AngularWithASP.Server
dotnet run --launch-profile https
```

Terminal 2
```powershell
cd angularwithasp.client
npm ci
npm start
```

If the development HTTPS certificate is missing run dotnet dev-certs https --trust once on Windows. If 7045 is busy verify https://localhost:7045/api/weather?city=Delhi returns the new report. The old /weatherforecast endpoint is retired. If 4200 is busy stop the previous Angular terminal. The proxy in src/proxy.json uses a local development certificate exception only. Do not deploy this configuration publicly.

## Walkthrough

1. src/main.ts bootstraps app/app-module.ts. All seven components live under src/app/components. Shared CSS lives in src/styles.css.
2. weather-search emits a city. The root app calls services/weather-api.ts. Angular forwards /api/** to C# on 7045. WeatherController calls WeatherService, which uses the first geocoding match and fetches current conditions and five daily forecasts in local city time. Check the region for ambiguous names.
3. current-weather, weather-summary and weather-forecast share a single report via inputs. The five-day mean averages daily means. Initial city is Greater Noida. Manual refresh and 15-minute polling while visible skip history. Current data is model-based and can remain unchanged between requests.
4. favourite-cities and search-history emit actions to app. ListsController uses WeatherDb to persist changes. Renaming edits a display label. Search history shows the last 20 successful user selections. Clear all deletes all history, leaving favourites and snapshots intact.
5. On a provider outage the newest saved report for the same query is marked as cached. A first search without network or cache will show an error. The API server itself must remain running.

## API and database demo

Use https://localhost:7045 or the Angular proxy at http://127.0.0.1:4200 with these paths. Use application/json for POST and PUT.

| Method | Path | Body or purpose |
|---|---|---|
| GET | /api/weather?city=Delhi | Combined report |
| GET | /api/weather/forecast?city=Pune | Same report including days |
| GET | /api/favourites | List cities |
| POST | /api/favourites | {"city":"Pune"} |
| PUT | /api/favourites/1 | {"label":"Home"} |
| DELETE | /api/favourites/1 | Remove by actual ID |
| GET | /api/history | Recent searches |
| POST | /api/history | {"city":"Delhi"} |
| DELETE | /api/history/1 | Remove by actual ID |
| DELETE | /api/history | Clear all searches |

EF Core applies the included migration on startup. Open AngularWithASP.Server/Weather.db with DB Browser for SQLite. Inspect FavouriteCities, SearchHistories and WeatherRecords in Browse Data. WeatherRecords stores a JSON snapshot per successful weather request. Data is shared locally without accounts. Snapshots have no automatic expiry. Avoid committing the database.

Run .\Test.ps1 in PowerShell from the solution directory with both servers active for a five-day report and temporary favourite CRUD check. For a manual demo, search Delhi, save, rename to Home, restart both servers, then check Home persists. Remove it and delete the search. Test an invalid city too. Run npm run build inside the client for a production compilation check.

Weather and geocoding: [Open-Meteo](https://open-meteo.com/) · [Forecast docs](https://open-meteo.com/en/docs) · [Geocoding docs](https://open-meteo.com/en/docs/geocoding-api) · [GeoNames](https://www.geonames.org/).
