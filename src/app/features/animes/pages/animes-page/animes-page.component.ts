import { ChangeDetectionStrategy, Component, computed, effect, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AnimeFacade } from '../../../../core/facades/anime.facede';
import { AnimeCardComponent } from "@features/animes/components/anime-card/anime-card.component";
import { PaginationComponent } from "@shared/components/pagination/pagination.component";

@Component({
  selector: 'animes-page',
  imports: [AnimeCardComponent, PaginationComponent],
  templateUrl: './animes-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class AnimesPageComponent {
  facade = inject(AnimeFacade);
  animeList = this.facade.animeList();


  ngOnInit(): void {
    if (this.facade.animeList().length === 0) {
      this.loadAnime(1, this.facade.pageSize(), this.facade.query());
    }
  }

constructor() {
    effect(() => {
      const query = this.facade.query();
      if (query && query.trim().length > 0) {
        this.loadAnime(1, this.facade.pageSize(), query);
      }
    });
 }


  changePage(page: number) {
    this.loadAnime(page, this.facade.pageSize() , this.facade.query())
  }

  private loadAnime (page: number, limit:number, query: string): void{
      this.facade.loadAnimeList({
      page,
      limit,
      q: query
    });
  }


}
