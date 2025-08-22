import { Genre } from "./genre.model";


export interface Anime {
  id: number;
  title: string;
  titleEnglish:   null | string;
  poster: string;
  synopsis: string;
  episodes: number;
  score: number;
  genres?: Genre[];
  year: number | null;
  airing: boolean;
  airedFrom: Date;
  airedTo: Date | null;
}
