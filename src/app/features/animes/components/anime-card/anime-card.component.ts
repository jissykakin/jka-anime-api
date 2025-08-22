import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Anime } from '@libs/models/anime.model';
import { FavoriteAnimeToggleComponent } from "../favorite-anime-toggle/favorite-anime-toggle.component";
import { AnimeImagePipe } from '@features/animes/pipes/anime-image.pipe';

@Component({
  selector: 'anime-card',
  imports: [RouterLink, FavoriteAnimeToggleComponent, AnimeImagePipe],
  templateUrl: './anime-card.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AnimeCardComponent {
   anime = input.required<Anime>();
}
