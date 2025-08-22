import { NgIf } from '@angular/common';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Anime } from '@libs/models/anime.model';
import { FavoriteAnimeToggleComponent } from "../favorite-anime-toggle/favorite-anime-toggle.component";
import { AnimeImagePipe } from '@features/animes/pipes/anime-image.pipe';


@Component({
  selector: 'anime-detail',
  imports: [NgIf, FavoriteAnimeToggleComponent, AnimeImagePipe],
  templateUrl: './anime-detail.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AnimeDetailComponent {
  animeId = input.required<Anime>();
}
