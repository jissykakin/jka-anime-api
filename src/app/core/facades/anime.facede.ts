import {  inject, Injectable } from '@angular/core';
import { Anime } from '@libs/models/anime.model';
import { Store } from '@ngrx/store';

import {
  loadAnimeList,
  loadAnimeDetail,
  addAnimeFavorite,
  removeAnimeFavorite,
  setAnimeQuery
 } from 'src/app/store/anime/anime-page.actions';

import {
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
  selectPageSize,
  selectQuery,
  selectSelectedAnime,
  selectSelectedPageable,
  selectTotalPages,
 } from 'src/app/store/anime/anime.selectors';


@Injectable()
export class AnimeFacade {
    private readonly store = inject(Store);

  readonly animeList = this.store.selectSignal(selectList);
  readonly currentPage = this.store.selectSignal(selectCurrentPage);
  readonly hasNext = this.store.selectSignal(selectHasNext);
  readonly hasPrev = this.store.selectSignal(selectHasPrev);
  readonly pageSize = this.store.selectSignal(selectPageSize);
  readonly totalPages = this.store.selectSignal(selectTotalPages);
  readonly loadingList = this.store.selectSignal(selectLoadingList);
  readonly errorList = this.store.selectSignal(selectErrorList);

  readonly SelectedPageable = this.store.selectSignal(selectSelectedPageable);

  readonly selectedAnime = this.store.selectSignal(selectSelectedAnime);
  readonly episodes = this.store.selectSignal(selectEpisodes);
  readonly loadingDetail = this.store.selectSignal(selectLoadingDetail);
  readonly errorDetail = this.store.selectSignal(selectErrorDetail);

  readonly favorites = this.store.selectSignal(selectFavorites);

  readonly query = this.store.selectSignal(selectQuery);

  // === ACCIONES ===
  loadAnimeList(params: { page: number, limit?: number, q?: string }) {
    this.store.dispatch(loadAnimeList(params));
  }

  loadAnimeDetail(id: number) {
    this.store.dispatch(loadAnimeDetail({ id }));
  }

  addFavorite(anime: Anime) {
    this.store.dispatch(addAnimeFavorite({ anime }));
  }

  removeFavorite(id: number) {
    this.store.dispatch(removeAnimeFavorite({ id }));
  }

  setQuery(query: string) {
  this.store.dispatch(setAnimeQuery({ query }));
}
}




















// import { Injectable, inject } from '@angular/core';
// import { AnimesService } from '@services/animes.service';
// import { AnimeStore } from 'src/app/store/anime/anime.state';



// @Injectable({ providedIn: 'root' })
// export class AnimeFacade {
//   private service = inject(AnimesService);
//   private store = inject(AnimeStore);

//   animeList = this.store.animeList;
//   favorites = this.store.favorites;
//   selectedAnime = this.store.selectedAnime;

//   loadAnimeList() {
//     this.service.getAnimeList().subscribe(list => this.store.setAnimeList(list));
//   }

//   loadAnimeById(id: number) {
//     this.service.getAnimeById(id).subscribe(anime => this.store.setSelectedAnime(anime));
//   }

//   addToFavorites(animeId: number) {
//     const anime = this.store.animeList().find(a => a.id === animeId);
//     if (anime) this.store.addFavorite(anime);
//   }

//   removeFromFavorites(animeId: number) {
//     this.store.removeFavorite(animeId);
//   }
// }
