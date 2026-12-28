import { Component, inject, Signal } from '@angular/core';
import { SearchBar } from './search-bar/search-bar';
import { CityResult } from './weather/weather.model';
import { CityWeather } from './city-weather/city-weather';
import { Store } from '@ngrx/store';
import { weatherFeature } from './weather/weather.feature';
import { weatherSearch, weatherSearchClear } from './weather/weather.actions';

@Component({
  imports: [SearchBar, CityWeather],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  private readonly store: Store = inject(Store);

  protected readonly results: Signal<CityResult[]> = this.store.selectSignal(
    weatherFeature.selectResults,
  );
  protected readonly hasSettled: Signal<boolean> = this.store.selectSignal(
    weatherFeature.selectHasSettled,
  );
  protected readonly isLoading: Signal<boolean> = this.store.selectSignal(
    weatherFeature.selectIsLoading,
  );

  protected search(input: string): void {
    this.store.dispatch(weatherSearch(input));
  }

  protected clear(): void {
    this.store.dispatch(weatherSearchClear());
  }
}
