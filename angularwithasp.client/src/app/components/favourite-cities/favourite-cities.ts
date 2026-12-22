import { Component, Input, Output, EventEmitter } from "@angular/core";
import { Favourite } from "../../models";

@Component({
  selector: "app-favourite-cities",
  standalone: false,
  templateUrl: "./favourite-cities.html",
})
export class FavouriteCities {
  @Input() items: Favourite[] = [];
  @Output() selectCity = new EventEmitter<string>();
  @Output() remove = new EventEmitter<number>();
  @Output() rename = new EventEmitter<Favourite>();
  edit(item: Favourite) {
    const label = prompt("New display name", item.label)?.trim();
    if (label) this.rename.emit({ ...item, label });
  }
}
