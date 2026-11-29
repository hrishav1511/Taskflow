import { createReducer, on } from '@ngrx/store';
import {
    loginFailed,
    loginStarted,
    loginSucceeded,
    logoutRequested,
    AuthUser,
    profileLoadFailed,
    profileLoaded,
    profileLoadRequested,
} from './auth.actions';

export interface AuthState {
    user: AuthUser | null;
    accessToken: string | null;
    loading: boolean;
    error: string | null;
    profileLoading: boolean;

}

export const initialAuthState: AuthState = {
    user: null,
    accessToken: null,
    loading: false,
    error: null,
    profileLoading: false,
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
        profileLoading: false,
    })),

    on(loginFailed, (state, { error }) => ({
        ...state,
        loading: false,
        error,
    })),

    on(logoutRequested, () => initialAuthState),

    on(profileLoadRequested, state => ({
        ...state,
        profileLoading: true,
        error: null,
    })),

    on(profileLoaded, (state, { user }) => ({
        ...state,
        user,
        profileLoading: false,
        error: null,
    })),

    on(profileLoadFailed, (state, { error }) => ({
        ...state,
        profileLoading: false,
        error,
    })),
);