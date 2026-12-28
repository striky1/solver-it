import { Service } from '@angular/core';
import { map, Observable } from 'rxjs';
import { fromFetch } from 'rxjs/fetch';
import { CityWeatherData, WeatherResponse } from './weather.model';

const API_URL = 'https://api.openweathermap.org/data/2.5/weather';
const API_KEY = 'f00c38e0279b7bc85480c3fe775d518c';

@Service()
export class WeatherApi {
  load(query: string): Observable<CityWeatherData> {
    const params = new URLSearchParams({ q: query, units: 'metric', appid: API_KEY });

    return fromFetch(`${API_URL}?${params}`, {
      selector: (response: Response): Promise<WeatherResponse> =>
        response.ok ? response.json() : Promise.reject(response),
    }).pipe(
      map(
        ({
          name,
          sys,
          weather: [{ description, icon }],
          main,
          wind,
        }: WeatherResponse): CityWeatherData => ({
          name,
          country: sys.country,
          description,
          icon,
          windSpeed: wind.speed,
          temp: main.temp,
        }),
      ),
    );
  }
}
