import { toSignal } from '@angular/core/rxjs-interop';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Anime } from '@libs/models/anime.model';
import { AnimeFacade } from 'src/app/core/facades/anime.facede';
import { EpisodeCardComponent } from "@features/animes/components/episode-card/episode-card.component";
import { AnimeDetailComponent } from "@features/animes/components/anime-detail/anime-detail.component";
import { BackButtonComponent } from "@shared/components/back-button/back-button.component";
import { map } from 'rxjs';

@Component({
  selector: 'anime-detail-page',
  imports: [EpisodeCardComponent, AnimeDetailComponent, BackButtonComponent],
  templateUrl: './anime-detail-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AnimeDetailPageComponent {

  private readonly route = inject(ActivatedRoute);
  private readonly facade = inject(AnimeFacade);

  readonly selectedAnime = this.facade.selectedAnime;
  readonly episodes = this.facade.episodes;
  readonly loadingDetail = this.facade.loadingDetail;
  readonly errorDetail = this.facade.errorDetail;
  readonly favorites = this.facade.favorites;

  ngOnInit(): void {

    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.facade.loadAnimeDetail(id);
    }
  }

  toggleFavorite(anime: Anime) {
    if (!anime) return;
    // Verificamos si ya está en favoritos
    const isFav = this.favorites().some(fav => fav.id === anime.id);
    if (isFav) {
      this.facade.removeFavorite(anime.id);
    } else {
      this.facade.addFavorite(anime);
    }
  }
}
