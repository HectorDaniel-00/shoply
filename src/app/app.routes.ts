import { Routes } from '@angular/router';
import { PublicLayout } from './layouts/public-layout/public-layout';

export const routes: Routes = [
  {
    path: 'home',
    component: PublicLayout,
    children: [
      {
        path: '',
        title: 'Shoply | Inicio',
        loadComponent: () =>
          import('@features/home/pages/home-page/home-page').then((m) => m.HomePage),
      },
    ],
  },
  {
    path: '**',
    redirectTo: 'home',
  },
];
