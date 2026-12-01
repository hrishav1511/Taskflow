import { inject } from '@angular/core';
import { HttpInterceptorFn } from '@angular/common/http';
import { Store } from '@ngrx/store';
import { switchMap, take } from 'rxjs';
import { selectAuthToken } from './auth.selectors';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const store = inject(Store);
  // const apiOrigin = 'https://taskflow-backend-0ith.onrender.com';

  // if (!req.url.startsWith(apiOrigin)) {
  //   return next(req);
  // }
  return store.select(selectAuthToken).pipe(
    take(1),
    switchMap(token => {
      if (!token) {
        return next(req);
      }

      const authenticatedRequest = req.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`,
        },
      });

      return next(authenticatedRequest);
    })
  );
};