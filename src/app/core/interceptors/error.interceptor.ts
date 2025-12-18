import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { ToastService } from '@core/services/toast.service';
import { catchError, throwError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const toastService = inject(ToastService);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      let message = 'An unexpected error occurred';

      if (error.status === 404) message = 'Resource not found';
      if (error.status === 401) message = 'Credentials are not correct';
      if (error.status === 500)
        message = 'Server error, please try again later';
      if (!navigator.onLine) message = 'No internet connection';

      toastService.show(message, 'info');

      return throwError(() => error);
    })
  );
};
