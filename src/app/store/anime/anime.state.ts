import { createFeature, createReducer, on } from '@ngrx/store';

import { Anime } from '@libs/models/anime.model';
import { Episode } from '@libs/models/episode.model';

import {
  addAnimeFavorite,
  loadAnimeDetail,
  loadAnimeList,
  removeAnimeFavorite,
  setAnimeQuery
} from './anime-page.actions';
import {
  loadAnimeDetailFailure,
  loadAnimeDetailSuccess,
  loadAnimeListFailure,
  loadAnimeListSuccess,
} from './anime-api.actions';
import { Pageable } from '@libs/models/pageable';

export interface State {

  list: Anime[];
  pageable: Pageable;
  selectedPageable: { page: number; limit: number };
  loadingList: boolean;
  errorList: string;

  selectedAnime: Anime | null;
  episodes: Episode[];
  loadingDetail: boolean;
  errorDetail: string ;

  favorites: Anime[];

  query: string;
}

export const initialAnimeState: State = {

  list:  [],
  pageable: {
      hasNext: false,
      hasPrev: false,
      currentPage: 1,
      totalPages: 0,
      pageSize: 20
  },
  selectedPageable: { page: 1, limit: 20 },
  loadingList: false,
  errorList: '',

  selectedAnime: null,
  episodes: [],
  loadingDetail: false,
  errorDetail: '',

  favorites: [],
  query: ''
};



// export interface State {
//   list: Anime[];
//   hasNext: boolean;
//   loadingList: boolean;
//   errorList: string | null;

//   selectedAnime: Anime | null;
//   episodes: Episode[];
//   loadingDetail: boolean;
//   errorDetail: string | null;

//   favorites: Anime[];

//   page: number;
//   query: string | undefined ;
// }

// export const initialAnimeState: State = {

//   list: [],
//   hasNext: false,
//   loadingList: false,
//   errorList: null,

//   selectedAnime: null,
//   episodes: [],
//   loadingDetail: false,
//   errorDetail: null,

//   favorites: [],
//   query: undefined
// };


export const animeReducer = createReducer(
  initialAnimeState,
  // --- LISTA ---
  on(loadAnimeList, (state) => ({
    ...state,
    loadingList: true,
    errorList: '',
  })),
  on(loadAnimeListSuccess, (state, { animes, pageable }) => ({
    ...state,
    list: animes,
    pageable: pageable,
    loadingList: false,
    selectedPageable: { page: pageable.currentPage, limit: pageable.pageSize }
  })),
  on(loadAnimeListFailure, (state, { errorAnimeList }) => ({
    ...state,
    loadingList: false,
    errorList: errorAnimeList,
  })),

  // --- DETALLE ---
  on(loadAnimeDetail, (state) => ({
    ...state,
    loadingDetail: true,
    errorDetail: '',
    selectedAnime: null,
    episodes: [],
  })),
  on(loadAnimeDetailSuccess, (state, { anime, episodes }) => ({
    ...state,
    loadingDetail: false,
    selectedAnime: anime,
    episodes,
  })),
  on(loadAnimeDetailFailure, (state, { errorDetail }) => ({
    ...state,
    loadingDetail: false,
    errorDetail,
  })),

  // --- FAVORITOS ---
  on(addAnimeFavorite, (state, { anime }) => ({
    ...state,
    favorites: [...state.favorites, anime],
  })),
  on(removeAnimeFavorite, (state, { id }) => ({
    ...state,
    favorites: state.favorites.filter(fav => fav.id !== id),
  })),

  // search
  on(setAnimeQuery, (state, { query }) => ({
    ...state,
    query
  })),
);

