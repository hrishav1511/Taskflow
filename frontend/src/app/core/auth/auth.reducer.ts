import { createReducer, on } from '@ngrx/store';
import {
    loginFailed,
    loginStarted,
    loginSucceeded,
    logoutRequested,
    AuthUser,
} from './auth.actions';

export interface AuthState {
    user: AuthUser | null;
    accessToken: string | null;
    loading: boolean;
    error: string | null;
}

export const initialAuthState: AuthState = {
    user: null,
    accessToken: null,
    loading: false,
    error: null,
};

export const authReducer = createReducer(
    initialAuthState,

    on(loginStarted, (state) => ({
        ...state,
        loading: true,
        error: null,
    })),

    on(loginSucceeded, (_state, { user, accessToken }) => ({
        user,
        accessToken,
        loading: false,
        error: null,
    })),

    on(loginFailed, (state, { error }) => ({
        ...state,
        loading: false,
        error,
    })),

    on(logoutRequested, () => initialAuthState)
);