import { Routes } from '@angular/router';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },

  {
    path: 'home',
    loadComponent: () =>
      import('./home/home.page').then(m => m.HomePage)
  },

  {
    path: 'moviedetail/:id',
    loadComponent: () =>
      import('./moviedetail/moviedetail.page').then(m => m.MoviedetailPage)
  },

  {
    path: 'favourites',
    loadComponent: () =>
      import('./favourites/favourites.page').then(m => m.FavouritesPage)
  },
  {
    path: 'persondetail',
    loadComponent: () => import('./persondetail/persondetail.page').then( m => m.PersondetailPage)
  },

//   {
//   path: 'persondetail/:id',
//   loadComponent: () =>
//     import('./persondetail/persondetail.page').then(m => m.PersondetailPage)
// }
];