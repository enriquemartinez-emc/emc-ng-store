import { HttpClient } from '@angular/common/http';
import {
  Login as LoginRequest,
  LoginResponse as AuthResponse,
  User,
} from '@core/models';
import { tap } from 'rxjs';
import { computed, effect, inject, Injectable, signal } from '@angular/core';
import { environment } from '@env/environment';
import { Router } from '@angular/router';
import { API_URL } from '@app/app.config';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);
  private readonly baseUrl = inject(API_URL);
  private readonly TOKEN_KEY = 'auth_token';

  private token = signal<string | undefined | null>(
    localStorage.getItem(this.TOKEN_KEY)
  );
  currentUser = signal<User | null>(null);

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
          // In a real app, you'd fetch the user profile here too
        })
      );
  }

  logout() {
    this.token.set(null);
    this.currentUser.set(null);
    localStorage.removeItem('auth_token');
    this.router.navigate(['/products']);
    console.log('User logged out successfully');
  }
}
