import { createAction, props } from '@ngrx/store';

export interface AuthUser {
  id: string;
  fullName: string;
  email: string;
}

export const loginStarted = createAction(
  '[Auth] Login Started',
  props<{ email: string; password: string }>()
);

export const loginSucceeded = createAction(
  '[Auth] Login Succeeded',
  props<{ user: AuthUser; accessToken: string }>()
);

export const loginFailed = createAction(
  '[Auth] Login Failed',
  props<{ error: string }>()
);

export const logoutRequested = createAction('[Auth] Logout Requested');

export const profileLoadRequested = createAction(
  '[Auth] Profile Load Requested'
);

export const profileLoaded = createAction(
  '[Auth] Profile Loaded',
  props<{ user: AuthUser }>()
);

export const profileLoadFailed = createAction(
  '[Auth] Profile Load Failed',
  props<{ error: string }>()
);