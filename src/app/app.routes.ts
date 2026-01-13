import { Routes } from '@angular/router';
import { PublicLayout } from './layouts/public-layout/public-layout';
import { PrivateLayout } from './layouts/private-layout/private-layout';

export const routes: Routes = [

  {
    path: '',
    component: PublicLayout,
    children: [
      {
        path: 'login',
        loadComponent: () =>
          import('./pages/login/login').then(m => m.Login),
      },
      {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full',
      }
    ]
  },

  {
    path: '',
    component: PrivateLayout,
    children: [
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./pages/dashboard/dashboard').then(m => m.Dashboard),
      },
      {
        path: 'producto',
        loadComponent: () =>
          import('./pages/producto/producto').then(m => m.Producto),
      },
      {
        path: 'apps',
        loadComponent: () =>
          import('./pages/apps/apps').then(m => m.Apps),
      },
      {
        path: 'paginaweb',
        loadComponent: () =>
          import('./pages/paginaweb/paginaweb').then(m => m.PaginaWeb),
        children: [
          {
            path: 'administrador',
            loadComponent: () =>
              import('./pages/paginaweb/administrador/administrador')
                .then(m => m.Administrador),
          }]
      },
      {
        path: 'servidores',
        loadComponent: () =>
          import('./pages/servidores/servidores').then(m => m.Servidores),
      },
      {
        path: 'tienda',
        loadComponent: () =>
          import('./pages/tienda/tienda').then(m => m.Tienda),
      }
    ]
  }
];
