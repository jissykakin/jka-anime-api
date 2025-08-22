import { AnimeEpisode, EpisodeAPIResponse } from "@libs/models/episode-api-response.model";
import { Episode } from "@libs/models/episode.model";

export class episodeMapper {

  static fromApi( api : AnimeEpisode): Episode {
    return {
      id: api.mal_id,
      url: api.url,
      title: api.title,
      aired: api.aired,
      score: api.score
    }
  }
}
