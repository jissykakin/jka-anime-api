// export { animeReducer } from './anime/anime.state';
// export * from './anime/anime-page.actions';
// export * from './anime/anime-api.actions';
// export * from './anime/anime.selectors';

// export { loadAnimeListEffect, loadAnimeDetailEffect } from './anime/anime.effects';



import { EnvironmentProviders, InjectionToken, isDevMode } from '@angular/core';
import { provideEffects } from '@ngrx/effects';
import {
  Action,
  ActionReducerMap,
  provideState,
  provideStore,
} from '@ngrx/store';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import { animeReducer } from './anime/anime.state';
import  * as AnimeEffects from './anime/anime.effects';
import { animeFeature } from './anime/anime.selectors';


const includeStoreDevTools = (): EnvironmentProviders[] => {
  if (isDevMode()) {
    return [
      provideStoreDevtools({
        maxAge: 25,
        logOnly: !isDevMode(),
        autoPause: true,
        trace: false,
        traceLimit: 75,
        connectInZone: true,
      }),
    ];
  } else {
    return [];
  }
};


const reducers:
  | ActionReducerMap<unknown, Action<string>>
  | InjectionToken<ActionReducerMap<unknown, Action<string>>> = {
  anime: animeReducer,
};

const states: EnvironmentProviders[] = [
  provideStore(reducers ),
  provideState(animeFeature),
];

const effects: EnvironmentProviders[] = [
  provideEffects([
    AnimeEffects
  ]),
];

export const store = [...states, ...effects, ...includeStoreDevTools()];
