import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideEffects } from '@ngrx/effects';
import { provideState, provideStore } from '@ngrx/store';
import * as weatherEffects from './weather/weather.effects';
import { weatherFeature } from './weather/weather.feature';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideStore(),
    provideState(weatherFeature),
    provideEffects(weatherEffects),
  ],
};
