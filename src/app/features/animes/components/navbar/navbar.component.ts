import { ChangeDetectionStrategy, Component, inject, signal, ViewChild } from '@angular/core';

import { Router, RouterLink } from '@angular/router';
import { MenuComponent } from '../menu/menu.component';
import { MenuItem } from '@libs/models/menu-item';
import { MENU_ITEMS } from '@libs/data/menu-items';
import { UpperCasePipe } from '@angular/common';
import { SearchComponent } from '@shared/components/search/search.component';
import { AnimeFacade } from 'src/app/core/facades/anime.facede';

@Component({
  selector: 'animes-navbar',
  imports: [RouterLink, MenuComponent, SearchComponent],
  templateUrl: './navbar.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NavbarComponent {
  private facade = inject(AnimeFacade);
  private router = inject(Router);
   @ViewChild(SearchComponent) searchCmp!: SearchComponent;

  readonly query = this.facade.query

  menuItems : MenuItem[] = MENU_ITEMS;
  readonly isMenuOpen = signal(false);

  toggleMenu(){
    this.isMenuOpen.update((state)=> !state)
  }

  onSearch(query: string) {
    if (query && query.trim().length > 0) {
      this.facade.setQuery(query);
      this.searchCmp.clearInput();
      this.router.navigate(['/animes']);
    }

  }

}
