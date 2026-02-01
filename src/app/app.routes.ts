import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { AppLayoutComponent } from './core/layout/app-layout.component';

export const routes: Routes = [
    {
        path: 'login',
        loadChildren: () =>
            import('./features/auth/auth.routes')
                .then(m => m.authRoutes)
    },
    {
        path: '',
        component: AppLayoutComponent,
        canActivate: [authGuard],
        children: [
        {
            path: 'feed',
            loadChildren: () =>
                import('./features/calls/calls.routes')
                    .then(m => m.callsRoutes)
        },
        {
            path: 'profile',
            loadChildren: () =>
                import('./features/profile/profile.routes')
                        .then(m => m.profileRoutes)
        },
        {
            path: 'wallet',
            loadChildren: () =>
                import('./features/wallet/wallet.route')
                        .then(m => m.walletRoutes)
        },
        { 
            path: '', 
            redirectTo: 'feed', 
            pathMatch: 'full' 
        }]
    }
];
