import { NgModule } from "@angular/core";
import { BrowserModule } from "@angular/platform-browser";
import { provideHttpClient } from "@angular/common/http";
import { WeatherSearch } from "./components/weather-search/weather-search";
import { CurrentWeather } from "./components/current-weather/current-weather";
import { WeatherSummary } from "./components/weather-summary/weather-summary";
import { WeatherForecast } from "./components/weather-forecast/weather-forecast";
import { FavouriteCities } from "./components/favourite-cities/favourite-cities";
import { SearchHistory } from "./components/search-history/search-history";
import { App } from "./components/app/app";

@NgModule({
  declarations: [
    WeatherSearch,
    CurrentWeather,
    WeatherSummary,
    WeatherForecast,
    FavouriteCities,
    SearchHistory,
    App,
  ],
  imports: [BrowserModule],
  providers: [provideHttpClient()],
  bootstrap: [App],
})
export class AppModule {}
