import { Component, signal, inject } from "@angular/core";
import { Report, Favourite, Entry } from "../../models";
import { WeatherApi } from "../../services/weather-api";
import { HttpErrorResponse } from "@angular/common/http";
import { Observable } from "rxjs";
@Component({
  selector: "app-root",
  standalone: false,
  templateUrl: "./app.html",
})
export class App {
  private api = inject(WeatherApi);
  report = signal<Report | null>(null);
  items = signal<Favourite[]>([]);
  recent = signal<Entry[]>([]);
  busy = signal(false);
  message = signal("");
  private timer?: ReturnType<typeof setInterval>;

  ngOnInit() {
    this.lists();
    this.load("Greater Noida", false);
    this.timer = setInterval(() => {
      const r = this.report();
      if (r && !document.hidden) this.load(r.city, false);
    }, 900000);
  }
  ngOnDestroy() {
    clearInterval(this.timer);
  }
  load(city: string, record = true) {
    if (this.busy() || city.length < 2) return;
    this.busy.set(true);
    this.message.set("");
    this.api.weather(city).subscribe({
      next: (r) => {
        this.report.set(r);
        this.busy.set(false);
        if (record) this.write(this.api.log(city));
      },
      error: (e) => {
        this.busy.set(false);
        this.report.set(null);
        this.fail(e);
      },
    });
  }
  fail(e: HttpErrorResponse) {
    this.message.set(
      typeof e.error === "string" && e.error.length < 120
        ? e.error
        : "Request failed (" + e.status + "). Check the API and try again.",
    );
  }
  lists() {
    this.api
      .favourites()
      .subscribe({
        next: (v) => this.items.set(v),
        error: (e) => this.fail(e),
      });
    this.api
      .history()
      .subscribe({
        next: (v) => this.recent.set(v),
        error: (e) => this.fail(e),
      });
  }
  write(action: Observable<unknown>) {
    this.message.set("");
    action.subscribe({ next: () => this.lists(), error: (e) => this.fail(e) });
  }
  save(city: string) {
    this.write(this.api.save(city));
  }
  rename(item: Favourite) {
    this.write(this.api.rename(item.id, item.label));
  }
  remove(id: number) {
    this.write(this.api.remove(id));
  }
  clear(id?: number) {
    this.write(this.api.clear(id));
  }
}
