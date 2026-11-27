import { Routes } from '@angular/router';
import { HubPage } from './hub-page';
import { EngineListPage } from './engine-list-page/engine-list-page';
import { EnginePage } from './engine-page/engine-page';

export const HUB_ROUTES: Routes = [
  {
    path: '',
    component: HubPage,
    children: [
      {
        path: '',
        component: EngineListPage,
        pathMatch: 'full',
      },
      {
        path: ':engine',
        component: EnginePage,
      },
    ],
  },
]
