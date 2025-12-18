import { Component, inject, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '@core/services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <div
      class="container d-flex justify-content-center align-items-center"
      style="min-height: 80vh;"
    >
      <div class="card shadow-lg p-4" style="width: 100%; max-width: 400px;">
        <div class="text-center mb-4">
          <h2 class="fw-bold">Welcome Back</h2>
          <p class="text-muted">Login to your account</p>
        </div>

        <form (submit)="$event.preventDefault(); submit()">
          <div class="mb-3">
            <label class="form-label">Username</label>
            <input
              type="text"
              class="form-control"
              name="username"
              [formControl]="username"
              required
              placeholder="mor_2314"
            />
          </div>
          <div class="mb-3">
            <label class="form-label">Password</label>
            <input
              type="password"
              class="form-control"
              name="password"
              [formControl]="password"
              required
              placeholder="83r5^_"
            />
          </div>

          <button
            type="submit"
            class="btn btn-primary w-100 py-2"
            [disabled]="isLoading()"
          >
            @if (isLoading()) {
            <span class="spinner-border spinner-border-sm me-2"></span>
            } Sign In
          </button>
        </form>

        <div class="mt-3 text-center small text-muted">
          Demo Creds: mor_2314 / 83r5^_
        </div>
      </div>
    </div>
  `,
})
export class LoginComponent {
  private auth = inject(AuthService);
  private router = inject(Router);

  username = new FormControl('', {
    validators: [Validators.required],
    nonNullable: true,
  });
  password = new FormControl('', {
    validators: [Validators.required],
    nonNullable: true,
  });
  isLoading = signal(false);

  submit() {
    this.isLoading.set(true);
    this.auth
      .login({
        username: this.username.value,
        password: this.password.value,
      })
      .subscribe({
        next: () => this.router.navigate(['/']),
        error: () => this.isLoading.set(false),
        complete: () => this.isLoading.set(false),
      });
  }
}
