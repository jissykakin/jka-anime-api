import { ChangeDetectionStrategy, Component, inject, Input, signal, input, effect } from '@angular/core';
import { Anime } from '@libs/models/anime.model';
import { AnimeFacade } from 'src/app/core/facades/anime.facede';

@Component({
  selector: 'anime-favorite-toggle',
  imports: [],
  template: `
     <div class="rating rating-xl bg-gray-300/[80.37%] absolute  z-40 right-0 top-0 p-2 rounded-md">
      <input type="checkbox"
      (click)="toggleFavorite()"
      [checked]="isFavorite()"
       name="rating-1"
       class="mask mask-star"
       aria-label="1 star" />
    </div>
    `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FavoriteAnimeToggleComponent {
  private facade = inject(AnimeFacade);

  anime = input.required<Anime>();


  isFavorite = signal(false);

  constructor() {
    effect(() => {
      const favs = this.facade.favorites(); // <- lee el signal
      const currentAnime = this.anime();    // <- lee el input signal
      this.isFavorite.set(favs.some(f => f.id === currentAnime?.id));
    });
  }

  toggleFavorite() {
    if (!this.anime()) return;

    if (this.isFavorite()) {
      this.facade.removeFavorite(this.anime().id);
    } else {
      this.facade.addFavorite(this.anime());
    }
  }
}
