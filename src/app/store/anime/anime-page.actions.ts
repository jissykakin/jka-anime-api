import { Anime } from '@libs/models/anime.model';
import { createActionGroup, props } from '@ngrx/store';

const AnimePageActions = createActionGroup({
    source: 'AnimePage',
    events:{
      //list
      // loadAnimeList: props<{ page: number; query? : string }>(),
      loadAnimeList: props<{ page: number; limit?: number; q?: string }>(),

      // //detail
      loadAnimeDetail: props<{ id: number }>(),

      //favorites
      addAnimeFavorite: props<{ anime: Anime }>(),
      removeAnimeFavorite: props<{ id: number }>(),

      //search
      setAnimeQuery : props<{ query: string }>(),

    }
});

export const {
  addAnimeFavorite,
  loadAnimeDetail,
  loadAnimeList,
  removeAnimeFavorite,
  setAnimeQuery,
} = AnimePageActions
