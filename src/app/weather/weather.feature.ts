import { createFeature, createReducer, createSelector, on } from '@ngrx/store';
import { CityResult } from './weather.model';
import {
  weatherCityFailed,
  weatherCityLoaded,
  weatherSearch,
  weatherSearchClear,
} from './weather.actions';

interface WeatherState {
  results: CityResult[];
  hasSettled: boolean;
}

const initialState: WeatherState = {
  results: [],
  hasSettled: false,
};

const settle = ({ results }: WeatherState, settled: CityResult): WeatherState => ({
  results: results.map((result: CityResult): CityResult =>
    result.query === settled.query ? settled : result,
  ),
  hasSettled: true,
});

export const weatherFeature = createFeature({
  name: 'weather',
  reducer: createReducer(
    initialState,
    on(weatherSearch, (state: WeatherState, { cities }): WeatherState =>
      cities.length
        ? { ...state, results: cities.map((query) => ({ query, status: 'loading' })) }
        : state,
    ),
    on(weatherSearchClear, () => initialState),
    on(weatherCityLoaded, (state, { query, weather }) =>
      settle(state, { query, status: 'loaded', weather }),
    ),
    on(weatherCityFailed, (state, { query, error }) => settle(state, { query, status: error })),
  ),
  extraSelectors: ({ selectResults }) => ({
    selectIsLoading: createSelector(selectResults, (results) =>
      results.some(({ status }) => status === 'loading'),
    ),
  }),
});
