import { Injectable, inject } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Report, Favourite, Entry } from "../models";

@Injectable({ providedIn: "root" })
export class WeatherApi {
  private http = inject(HttpClient);
  weather(city: string) {
    return this.http.get<Report>("/api/weather", { params: { city } });
  }
  favourites() {
    return this.http.get<Favourite[]>("/api/favourites");
  }
  save(city: string) {
    return this.http.post<Favourite>("/api/favourites", { city });
  }
  rename(id: number, label: string) {
    return this.http.put<Favourite>("/api/favourites/" + id, { label });
  }
  remove(id: number) {
    return this.http.delete("/api/favourites/" + id);
  }
  history() {
    return this.http.get<Entry[]>("/api/history");
  }
  log(city: string) {
    return this.http.post<Entry>("/api/history", { city });
  }
  clear(id?: number) {
    return this.http.delete(
      "/api/history" + (id === undefined ? "" : "/" + id),
    );
  }
}
