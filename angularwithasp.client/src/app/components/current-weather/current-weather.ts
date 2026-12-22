import { Component, Input, Output, EventEmitter } from "@angular/core";
import { Report, condition } from "../../models";

@Component({
  selector: "app-current-weather",
  standalone: false,
  templateUrl: "./current-weather.html",
})
export class CurrentWeather {
  @Input({ required: true }) report!: Report;
  condition = condition;
  @Output() save = new EventEmitter<void>();
  @Output() refresh = new EventEmitter<void>();
}
