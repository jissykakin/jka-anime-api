import { Anime } from '@libs/models/anime.model';
import { Episode } from '@libs/models/episode.model';
import { Pageable } from '@libs/models/pageable';
import { createActionGroup, props } from '@ngrx/store';

const AnimeApiActions = createActionGroup({
  source: 'Anime API',
  events: {
    //list
    // loadAnimeListSuccess: props<{ animes: Anime[]; hasNext: boolean }>(),
    loadAnimeListSuccess: props<{ animes: Anime[]; pageable: Pageable  }>(),
    loadAnimeListFailure: props<{ errorAnimeList: string }>(),

    // detail
    LoadAnimeDetailSuccess: props<{ anime: Anime; episodes: Episode[] }>(),
    LoadAnimeDetailFailure: props<{ errorDetail : string }>(),
  }
})

export const {
  loadAnimeDetailFailure,
  loadAnimeDetailSuccess,
  loadAnimeListFailure,
  loadAnimeListSuccess,
} = AnimeApiActions
