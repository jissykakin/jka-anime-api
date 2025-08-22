import { createFeature, createSelector, select } from '@ngrx/store';
import { animeReducer } from "./anime.state";



export const animeFeature = createFeature({
  name: 'animes',
  reducer: animeReducer,
  extraSelectors: ({ selectAnimesState }) => ({
      selectCurrentPage : createSelector(selectAnimesState, (state) => state.pageable.currentPage),
      selectTotalPages : createSelector( selectAnimesState, (state) => state.pageable.totalPages),
      selectHasNext : createSelector(selectAnimesState, (state) => state.pageable.hasNext),
      selectHasPrev : createSelector( selectAnimesState, (state) => state.pageable.hasPrev),
      selectPageSize : createSelector( selectAnimesState,(state) => state.pageable.pageSize)
    })
})

 export const {
  selectCurrentPage,
  selectEpisodes,
  selectErrorDetail,
  selectErrorList,
  selectFavorites,
  selectHasNext,
  selectHasPrev,
  selectList,
  selectLoadingDetail,
  selectLoadingList,
  selectPageable,
  selectPageSize,
  selectQuery,
  selectSelectedAnime,
  selectSelectedPageable,
  selectTotalPages,
} = animeFeature;
