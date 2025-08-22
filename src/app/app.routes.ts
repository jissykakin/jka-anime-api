import { Routes } from '@angular/router';
import { NotFoundPageComponent } from '@shared/pages/not-found-page/not-found-page.component';

export const routes: Routes = [
  {
    path: '',
    loadChildren: () => import('./features/animes/animes.routes')
  },
  {
    path:'**',
    component: NotFoundPageComponent
  }
];
