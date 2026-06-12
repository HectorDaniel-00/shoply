import { Routes } from '@angular/router';
import { PublicLayout } from './layouts/public-layout/public-layout';
import { AuthLayout } from '@layouts/auth-layout/auth-layout';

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
    path: 'security',
    component: PublicLayout,
    children: [
      {
        path: 'login',
        title: 'Shoply | Iniciar sesión',
        loadComponent: () =>
          import('@features/auth/pages/login-page/login-page').then((m) => m.LoginPage),
      },
      {
        path: 'register',
        title: 'Shoply | Crear cuenta',
        loadComponent: () =>
          import('@features/auth/pages/register-page/register-page').then((m) => m.RegisterPage),
      },
    ],
  },
  {
    path: 'dashboard',
    component: AuthLayout,
  },
  {
    path: '**',
    redirectTo: 'home',
  },
];
