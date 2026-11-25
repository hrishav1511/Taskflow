import { inject, Injectable } from "@angular/core";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { AuthService } from "./auth.service";
import { loginFailed, loginStarted, loginSucceeded } from "./auth.actions";
import { catchError, exhaustMap, map, of } from "rxjs";
import { HttpErrorResponse } from "@angular/common/http";

@Injectable()
export class AuthEffects {

    private readonly action = inject(Actions);
    private readonly authservice = inject(AuthService);


    login$ = createEffect(() =>
    this.action.pipe(
      ofType(loginStarted),
      exhaustMap(({ email, password }) =>
        this.authservice.login({ email, password }).pipe(
          map((response) =>
            loginSucceeded({
              user: {
                id: response.id,
                fullName: response.fullName,
                email: response.email,
              },
              accessToken: response.accessToken,
            })
          ),
          catchError((error: HttpErrorResponse) =>
            of(
              loginFailed({
                error:
                  error.error?.message ??
                  'Login failed. Please check your details and try again.',
              })
            )
          )
        )
      )
    )
  );
}
