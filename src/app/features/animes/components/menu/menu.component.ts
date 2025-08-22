import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { MenuItem } from '../../../../libs/models/menu-item';
import { RouterLink } from '@angular/router';
import { UpperCasePipe } from '@angular/common';

@Component({
  selector: 'animes-menu',
  imports: [RouterLink, UpperCasePipe],
  templateUrl: './menu.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MenuComponent {
  items = input.required<MenuItem[]>();
  style = input.required<string>();
}
