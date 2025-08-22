import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { map, Observable, tap } from 'rxjs';

import { environment } from 'src/environments/environment';
import { Anime } from '@libs/models/anime.model';
import { AnimeApi, AnimeAPIResponse, AnimeIDResponse } from '@libs/models/anime-api.model';
import { animeMapper } from '../mapper/anime.mapper';
import { Episode } from '@libs/models/episode.model';
import { EpisodeAPIResponse } from '@libs/models/episode-api-response.model';
import { Pageable } from '@libs/models/pageable';
import { pageableMapper } from '../mapper/pageable.mapper';
import { episodeMapper } from '../mapper/episode.mapper';


const baseUrl = environment.baseUrlApi;

@Injectable({
  providedIn: 'root'
})
export class AnimesService {
  private http = inject(HttpClient);

  getAnimeList(params: { page: number; limit?: number; q?: string } ):
  Observable<{ animes: Anime[]; pageable: Pageable }> {


    let httpParams = new HttpParams({ fromObject: { ...params } });


    return this.http.get<AnimeAPIResponse>(`${baseUrl}/anime`, { params: httpParams })
    .pipe(
      map((resp) => ({
        animes: resp.data.map(animeMapper.fromApi),
        pageable: pageableMapper.fromApi(resp.pagination)
      }))
    );
  }

  getAnimeById(id: number): Observable<Anime> {
    return this.http.get<AnimeIDResponse>(`${baseUrl}/anime/${id}`).pipe(
      map((resp) => animeMapper.fromApi(resp.data))
    );
  }

  getEpisodesByAnimeId(id: number): Observable<Episode[]> {
    return this.http.get<EpisodeAPIResponse>(`${baseUrl}/anime/${id}/episodes`).pipe(
      map(resp => resp.data.map(episodeMapper.fromApi))
    );
  }


}
