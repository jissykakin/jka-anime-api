import { Routes } from "@angular/router"
import AnimesPageComponent from "./pages/animes-page/animes-page.component";
import { AnimeDetailPageComponent } from "./pages/anime-detail-page/anime-detail-page.component";
import { AnimeLayoutComponent } from "./layouts/anime-layout/anime-layout.component";
import { AnimesFavoritesPageComponent } from "./pages/animes-favorites-page/animes-favorites-page.component";

const animesRoutes: Routes = [
  {
    path: '',
    component: AnimeLayoutComponent,
    children:[
      {
        path: '',
        component: AnimesPageComponent
      },
      {
        path:'animes/favorites',
        component: AnimesFavoritesPageComponent
      },
      {
        path: 'animes/:id',
        component: AnimeDetailPageComponent
      },
      {
        path:'**',
        redirectTo: ''
      },
    ]
  }
]

export default animesRoutes;
