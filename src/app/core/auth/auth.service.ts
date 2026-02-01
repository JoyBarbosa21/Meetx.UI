import { inject, Injectable, signal } from '@angular/core';
import { map, tap } from 'rxjs';

import { AuthApiService, LoginRequest } from './auth-api.service';
import { TokenService } from './token.service';
import { Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class AuthService {

    readonly isAuthenticatedSignal = signal<boolean>(false);

    private readonly router = inject(Router);
    
    constructor(
        private readonly api: AuthApiService,
        private readonly token: TokenService
    ) {
        this.isAuthenticatedSignal.set(this.token.has());
    }

    login(payload: LoginRequest) {
        return this.api.login(payload).pipe(
            tap(response => {
                this.token.set(response.accessToken);
                this.isAuthenticatedSignal.set(true);
                this.router.navigateByUrl('/feed');
            }),
            map(() => void 0)
        );
    }

    logout(): void {
        this.token.clear();
        this.isAuthenticatedSignal.set(false);
        this.router.navigateByUrl('/login');
    }

    getAccessToken(): string | null {
        return this.token.get();
    }

    isAuthenticated(): boolean {
        return this.token.has();
    }
}
