import { Routes } from '@angular/router';

export const walletRoutes: Routes = [
  {
    path: '',
    loadComponent: () =>
        import('./wallet.page')
            .then(m => m.WalletPage)
  }
];
