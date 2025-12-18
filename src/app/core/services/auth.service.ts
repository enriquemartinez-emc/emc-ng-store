import { HttpClient, httpResource } from '@angular/common/http';
import {
  Login as LoginRequest,
  LoginResponse as AuthResponse,
  User,
} from '@core/models';
import { tap } from 'rxjs';
import { computed, effect, inject, Injectable, signal } from '@angular/core';

import { Router } from '@angular/router';
import { API_URL } from '@app/app.config';
import { ToastService } from '@core/services/toast.service';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);
  private readonly baseUrl = inject(API_URL);
  private toastService = inject(ToastService);
  private readonly TOKEN_KEY = 'auth_token';

  private token = signal<string | undefined | null>(
    localStorage.getItem(this.TOKEN_KEY)
  );

  isAuthenticated = computed(() => !!this.token());

  constructor() {
    // Auto-sync token to storage
    effect(() => {
      const token = this.token();
      if (token) localStorage.setItem(this.TOKEN_KEY, token);
      else localStorage.removeItem(this.TOKEN_KEY);
    });
  }

  login(credentials: LoginRequest) {
    return this.http
      .post<AuthResponse>(`${this.baseUrl}/auth/login`, credentials)
      .pipe(
        tap((response) => {
          this.token.set(response.token);
        })
      );
  }

  logout() {
    this.token.set(null);
    localStorage.removeItem('auth_token');
    this.toastService.show('User is logged out', 'success');
    this.router.navigate(['/products']);
  }

  userResource = httpResource<User>(() => {
    const currentToken = this.token();
    if (!currentToken) return undefined; // Returns undefined if no token, no request made
    return `${this.baseUrl}/users/1`; // Simulating user ID 1 for this demo
  });

  user = computed(() => this.userResource.value());
}
