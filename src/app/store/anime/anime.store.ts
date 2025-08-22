import { Injectable, signal } from '@angular/core';
import { Anime } from '@libs/models/anime.model';


@Injectable({ providedIn: 'root' })
export class AnimeStore {
  // Estado global con signals
  private _animeList = signal<Anime[]>([]);
  private _favorites = signal<Anime[]>([]);
  private _selectedAnime = signal<Anime | null>(null);

  // Exposición del estado
  animeList = this._animeList.asReadonly();
  favorites = this._favorites.asReadonly();
  selectedAnime = this._selectedAnime.asReadonly();

  // Acciones del estado
  setAnimeList(list: Anime[]) {
    this._animeList.set(list);
  }

  setSelectedAnime(anime: Anime) {
    this._selectedAnime.set(anime);
  }

  addFavorite(anime: Anime) {
    if (!this._favorites().some(fav => fav.id === anime.id)) {
      this._favorites.update(favs => [...favs, anime]);
    }
  }

  removeFavorite(animeId: number) {
    this._favorites.update(favs => favs.filter(f => f.id !== animeId));
  }
}

