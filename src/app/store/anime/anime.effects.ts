import { inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { AnimesService } from '@services/animes.service';
import { loadAnimeDetail, loadAnimeList } from './anime-page.actions';
import { catchError, forkJoin, map, mergeMap, of, switchMap } from 'rxjs';
import {
  loadAnimeDetailFailure,
  loadAnimeDetailSuccess,
  loadAnimeListFailure,
  loadAnimeListSuccess } from './anime-api.actions';

export const loadAnimeListEffect = createEffect(
    (
      actions$ = inject(Actions),
      animeService = inject(AnimesService),
    ) => {
      return actions$.pipe(
        ofType(loadAnimeList),
        switchMap(({ page, limit, q }) =>
          animeService.getAnimeList( { page, limit, q}).pipe(
            map(({ animes, pageable}) =>
              loadAnimeListSuccess({ animes, pageable}),
            ),
            catchError((error: any) =>
              of(
                loadAnimeListFailure({
                  errorAnimeList: error.message || 'Error cargando animes',
                }),
              ),
            ),
          ),
        ),
      );
    },
    { functional: true }
  );

export const loadAnimeDetailEffect =  createEffect(
    (
      actions$ = inject(Actions),
      animeService = inject(AnimesService),
    ) => {
      return actions$.pipe(
        ofType(loadAnimeDetail),
        switchMap(({ id }) =>
          forkJoin({
            anime: animeService.getAnimeById(id),
            episodes: animeService.getEpisodesByAnimeId(id),
          }).pipe(
            map(({ anime, episodes }) =>
              loadAnimeDetailSuccess({ anime, episodes }),
            ),
            catchError((error) =>
              of(
                loadAnimeDetailFailure({
                  errorDetail: error.message || 'Error cargando detalle de anime',
                }),
              ),
            ),
          ),
        ),
      );
    },
    { functional: true }
  );


