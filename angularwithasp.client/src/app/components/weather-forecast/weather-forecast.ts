import { Component, Input } from "@angular/core";
import { Day, condition } from "../../models";

@Component({
  selector: "app-weather-forecast",
  standalone: false,
  templateUrl: "./weather-forecast.html",
})
export class WeatherForecast {
  @Input({ required: true }) days!: Day[];
  condition = condition;
}
