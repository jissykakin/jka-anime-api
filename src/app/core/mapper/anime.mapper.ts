import { AnimeApi, Demographic } from "@libs/models/anime-api.model";
import { Anime } from "@libs/models/anime.model";
import { Genre } from "@libs/models/genre.model";


export class animeMapper {

  static fromApi( api : AnimeApi): Anime {
    return {
      id : api.mal_id,
      title: api.title,
      titleEnglish: api.title_english,
      poster: api.images?.webp?.image_url
        ?? api.images?.jpg?.image_url
        ?? '',
      synopsis: api.synopsis,
      episodes: api.episodes ?? 0,
      score: api.score,
      genres: api.genres.map((g) => animeMapper.genresFromApi(g)),
      year: api.year,
      airing: api.airing,
      airedFrom: api.aired.from,
      airedTo: api.aired.to,
    }
  }

  static genresFromApi ( genres: Demographic ): Genre{
    return {
      id: genres.mal_id,
      name: genres.name
    }
  }

}
