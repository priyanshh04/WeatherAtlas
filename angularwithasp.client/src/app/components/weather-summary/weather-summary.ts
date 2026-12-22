import { Component, Input } from "@angular/core";
import { Day } from "../../models";

@Component({
  selector: "app-weather-summary",
  standalone: false,
  templateUrl: "./weather-summary.html",
})
export class WeatherSummary {
  @Input({ required: true }) days!: Day[];
  get high() {
    return Math.max(...this.days.map((d) => d.high));
  }
  get low() {
    return Math.min(...this.days.map((d) => d.low));
  }
  get average() {
    return this.days.reduce((sum, d) => sum + d.mean, 0) / this.days.length;
  }
}
