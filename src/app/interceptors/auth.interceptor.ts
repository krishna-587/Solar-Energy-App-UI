import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const token = authService.getToken();

  console.log('🔍 Auth Interceptor Called');
  console.log('Token exists:', !!token);
  console.log('Request URL:', req.url);

  let authReq = req;
  if (token) {
    console.log('✅ Adding Authorization header');
    authReq = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
  } else {
    console.log('❌ No token found');
  }

  return next(authReq).pipe(
    catchError((error) => {
      console.error('HTTP Error:', error.status, error.message);
      if (error.status === 401) {
        console.log('🔐 Unauthorized - logging out');
        authService.logout();
        router.navigate(['/login']);
      }
      return throwError(() => error);
    })
  );
};
