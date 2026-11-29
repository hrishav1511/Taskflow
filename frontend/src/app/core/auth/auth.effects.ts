import { inject, Injectable } from "@angular/core";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { AuthService } from "./auth.service";
import { loginFailed, loginStarted, loginSucceeded, profileLoaded, profileLoadFailed, profileLoadRequested } from "./auth.actions";
import { catchError, exhaustMap, map, of, tap } from "rxjs";
import { HttpErrorResponse } from "@angular/common/http";
import { Router } from "@angular/router";

@Injectable()
export class AuthEffects {

    private readonly actions$ = inject(Actions);
    private readonly authservice = inject(AuthService);
    private readonly router = inject(Router) 


  login$ = createEffect(() =>
  this.actions$.pipe(
    ofType(loginStarted),
    exhaustMap(({ email, password }) =>
      this.authservice.login({ email, password }).pipe(
        map(response =>
          loginSucceeded({
            user: {
              id: response.id,
              fullName: response.fullName,
              email: response.email,
            },
            accessToken: response.accessToken,
          }),
        ),
        catchError((error: HttpErrorResponse) =>
          of(loginFailed({
            error:
              error.error?.message ??
              'Login failed. Please check your details and try again.',
          }))
        )
      )
    )
  )
);

loginSuccessNavigation$ = createEffect(
  () =>
    this.actions$.pipe(
      ofType(loginSucceeded),
      tap(() => this.router.navigateByUrl('/dashboard'))
    ),
  { dispatch: false }
);


profile$ = createEffect(() =>
  this.actions$.pipe(
    ofType(profileLoadRequested),
    exhaustMap(() =>
      this.authservice.getCurrentUser().pipe(
        map(user => profileLoaded({ user:{
          id: user.id,
          fullName: user.fullname,
          email: user.email
        } })),
        catchError((error: HttpErrorResponse) =>
          of(
            profileLoadFailed({
              error:
                error.error?.message ??
                'Could not load your profile. Please try again.',
            })
          )
        )
      )
    )
  )
);
}
