import { Component, computed, input, InputSignal, Signal } from '@angular/core';

const DATE_FORMAT = new Intl.DateTimeFormat('en-GB', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
});

@Component({
  selector: 'app-city-weather',
  styleUrl: './city-weather.scss',
  templateUrl: './city-weather.html',
})
export class CityWeather {
  readonly name: InputSignal<string> = input.required<string>();
  readonly country: InputSignal<string> = input.required<string>();
  readonly description: InputSignal<string> = input.required<string>();
  readonly icon: InputSignal<string> = input.required<string>();
  readonly windSpeed: InputSignal<number> = input.required<number>();
  readonly temp: InputSignal<number> = input.required<number>();

  protected readonly date: string = DATE_FORMAT.format(new Date());
  protected readonly roundedTemp: Signal<number> = computed((): number => Math.round(this.temp()));
  protected readonly iconUrl: Signal<string> = computed(
    () => `https://openweathermap.org/img/wn/${this.icon()}@2x.png`,
  );
}
