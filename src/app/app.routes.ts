import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'hub',
    loadChildren: () => import('./pages/hub/hub-routes').then((routes) => routes.HUB_ROUTES),
  },
  {
    path: '',
    redirectTo: '/hub',
    pathMatch: 'full',
  },
];
