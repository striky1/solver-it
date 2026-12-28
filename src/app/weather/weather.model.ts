export interface CityWeatherData {
  name: string;
  country: string;
  description: string;
  icon: string;
  windSpeed: number;
  temp: number;
}

export type CityError = 'not-found' | 'failed';

export type CityResult =
  | { query: string; status: 'loading' | CityError }
  | { query: string; status: 'loaded'; weather: CityWeatherData };

export interface WeatherResponse {
  name: string;
  sys: { country: string };
  weather: { description: string; icon: string }[];
  main: { temp: number };
  wind: { speed: number };
}
