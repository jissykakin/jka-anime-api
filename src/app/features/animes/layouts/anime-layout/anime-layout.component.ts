import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from "@features/animes/components/navbar/navbar.component";


@Component({
  selector: 'app-anime-layout',
  imports: [NavbarComponent, RouterOutlet],
  templateUrl: './anime-layout.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AnimeLayoutComponent { }
