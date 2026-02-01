import { Routes } from '@angular/router';
import { authGuard } from '../../core/guards/auth.guard';

export const callsRoutes: Routes = [
  {
    path: '',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./feed/calls-feed.page')
        .then(m => m.CallsFeedPage)
  }
];
