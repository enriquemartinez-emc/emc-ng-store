import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '@core/services/auth.service';
import { ToastService } from '@core/services/toast.service';
import { catchError, throwError } from 'rxjs';

export const authInterceptor: HttpInterceptorFn = (request, next) => {
  const authService = inject(AuthService);
  const toastService = inject(ToastService);
  const token = localStorage.getItem('auth_token');

  const cloned = token
    ? request.clone({ setHeaders: { Authorization: `Bearer ${token}` } })
    : request;

  return next(cloned).pipe(
    catchError((error) => {
      if (error.status === 401) {
        if (!request.url.includes('/auth/login')) {
          authService.logout();
          toastService.show('Session expired. Please login again.', 'info');
        }
      }
      return throwError(() => error);
    })
  );
};
