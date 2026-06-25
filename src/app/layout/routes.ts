import { Routes } from '@angular/router';

export const placeRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./layout').then((m) => m.Layout),
    children: [
      {
        path: '',
        redirectTo: 'explore',
        pathMatch: 'full',
      },
      {
        path: 'explore',
        loadComponent: () => import('./children/explore/explore').then((m) => m.Explore),
      },
      {
        path: 'wishlist',
        loadComponent: () => import('./children/wishlist/wishlist').then((m) => m.Wishlist),
      },
    ],
  },
];
