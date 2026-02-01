import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { delay, Observable, of, throwError } from 'rxjs';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  accessToken: string;
}

@Injectable({ providedIn: 'root' })
export class AuthApiService {

  private readonly baseUrl = '/api/auth';

  constructor(private http: HttpClient) {}

  login(payload: LoginRequest): Observable<LoginResponse> {

    const isValid =
      payload.email === 'admin@meetx.com' &&
      payload.password === '123456';

    if (!isValid) {
      return throwError(() => new Error('Invalid credentials')).pipe(
        delay(800)
      );
    }

    return of({
      accessToken: 'mock-jwt-token-123456'
    }).pipe(
      delay(800)
    );
  }
}
