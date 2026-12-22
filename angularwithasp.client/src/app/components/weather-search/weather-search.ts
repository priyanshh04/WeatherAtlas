import { Component, Input, Output, EventEmitter } from "@angular/core";

@Component({
  selector: "app-weather-search",
  standalone: false,
  templateUrl: "./weather-search.html",
})
export class WeatherSearch {
  @Input() busy = false;
  @Output() search = new EventEmitter<string>();
}
