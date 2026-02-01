import { Routes } from '@angular/router';

export const profileRoutes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./view/profile.page')
        .then(m => m.ProfilePage)
  },
  {
    path: 'edit',
    loadComponent: () =>
      import('./edit/edit-profile.page')
        .then(m => m.EditProfilePage)
  }
];
