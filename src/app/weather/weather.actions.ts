import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { parseCities } from './parse-cities';
import { CityError, CityWeatherData } from './weather.model';

const WeatherActions = createActionGroup({
  source: 'Weather',
  events: {
    'Weather Search': (input: string) => ({ cities: parseCities(input) }),
    'Weather Search Clear': emptyProps(),
    'Weather City Loaded': props<{ query: string; weather: CityWeatherData }>(),
    'Weather City Failed': props<{ query: string; error: CityError }>(),
  },
});

export const { weatherSearch, weatherCityLoaded, weatherCityFailed, weatherSearchClear } =
  WeatherActions;
