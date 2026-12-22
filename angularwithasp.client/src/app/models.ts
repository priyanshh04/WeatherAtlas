export interface Day {
  date: string;
  high: number;
  low: number;
  mean: number;
  code: number;
}
export interface Report {
  city: string;
  location: string;
  localTime: string;
  zone: string;
  temperature: number;
  humidity: number;
  wind: number;
  code: number;
  days: Day[];
  fetchedAt: string;
  cached: boolean;
}
export interface Favourite {
  id: number;
  city: string;
  label: string;
}
export interface Entry {
  id: number;
  city: string;
  searchedAt: string;
}

export function condition(code: number) {
  if (code <= 3)
    return ["Clear", "Mainly clear", "Partly cloudy", "Overcast"][code];
  if (code <= 48) return "Fog";
  if (code <= 57) return "Drizzle";
  if (code <= 67) return "Rain";
  if (code <= 77) return "Snow";
  if (code <= 82) return "Showers";
  if (code <= 86) return "Snow showers";
  return "Thunderstorms";
}
