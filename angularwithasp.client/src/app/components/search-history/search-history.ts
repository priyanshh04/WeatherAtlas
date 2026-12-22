import { Component, Input, Output, EventEmitter } from "@angular/core";
import { Entry } from "../../models";

@Component({
  selector: "app-search-history",
  standalone: false,
  templateUrl: "./search-history.html",
})
export class SearchHistory {
  @Input() items: Entry[] = [];
  @Output() selectCity = new EventEmitter<string>();
  @Output() clear = new EventEmitter<number | undefined>();
  clearAll() {
    if (confirm("Clear all searches?")) this.clear.emit(undefined);
  }
}
