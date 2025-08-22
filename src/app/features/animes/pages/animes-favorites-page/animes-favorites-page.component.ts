import { ChangeDetectionStrategy, Component, computed, effect, inject } from '@angular/core';
import { AnimeFacade } from 'src/app/core/facades/anime.facede';
import { AnimeCardComponent } from "@features/animes/components/anime-card/anime-card.component";
import { BackButtonComponent } from "@shared/components/back-button/back-button.component";

@Component({
  selector: 'animes-favorites-page',
  imports: [AnimeCardComponent, BackButtonComponent],
  templateUrl: './animes-favorites-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AnimesFavoritesPageComponent {
  facade = inject(AnimeFacade);

  readonly favorites = this.facade.favorites;

}
