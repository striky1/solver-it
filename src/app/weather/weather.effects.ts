import { inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, filter, from, map, mergeMap, of, switchMap, takeUntil } from 'rxjs';
import { WeatherApi } from './weather-api';
import {
  weatherCityFailed,
  weatherCityLoaded,
  weatherSearch,
  weatherSearchClear,
} from './weather.actions';

export const loadWeather = createEffect(
  (actions = inject(Actions), api: WeatherApi = inject(WeatherApi)) =>
    actions.pipe(
      ofType(weatherSearch),
      filter(({ cities }) => cities.length > 0),
      switchMap(({ cities }) =>
        from(cities).pipe(
          mergeMap((query) =>
            api.load(query).pipe(
              map((weather) => weatherCityLoaded({ query, weather })),
              catchError(({ status }: { status?: number }) =>
                of(
                  weatherCityFailed({
                    query,
                    error: status === 404 ? 'not-found' : 'failed',
                  }),
                ),
              ),
            ),
          ),
          takeUntil(actions.pipe(ofType(weatherSearchClear))),
        ),
      ),
    ),
  { functional: true },
);
