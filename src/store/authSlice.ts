import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { apiRequest, ApiRequestError } from '../lib/api';

export interface AuthUser {
    id: string;
    name: string;
    email: string;
}

interface Credentials {
    email: string;
    password: string;
}

interface Registration extends Credentials {
    name: string;
}

interface AuthState {
    user: AuthUser | null;
    status: 'loading' | 'idle' | 'saving';
    error: string | null;
}

const initialState: AuthState = { user: null, status: 'loading', error: null };

export const restoreSession = createAsyncThunk('auth/restore', async () => {
    try {
        const response = await apiRequest<{ user: AuthUser }>('/api/auth/me');
        return response.user;
    } catch (error) {
        if (error instanceof ApiRequestError && error.status === 401) {
            return null;
        }
        throw error;
    }
});

export const login = createAsyncThunk('auth/login', async (credentials: Credentials) => {
    const response = await apiRequest<{ user: AuthUser }>('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify(credentials),
    });
    return response.user;
});

export const register = createAsyncThunk('auth/register', async (details: Registration) => {
    const response = await apiRequest<{ user: AuthUser }>('/api/auth/register', {
        method: 'POST',
        body: JSON.stringify(details),
    });
    return response.user;
});

export const logout = createAsyncThunk('auth/logout', async () => {
    await apiRequest<{ message: string }>('/api/auth/logout', { method: 'POST' });
});

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        clearAuthError(state) {
            state.error = null;
        },
    },
    extraReducers(builder) {
        builder
            .addCase(restoreSession.pending, (state) => {
                state.status = 'loading';
                state.error = null;
            })
            .addCase(restoreSession.fulfilled, (state, action) => {
                state.user = action.payload;
                state.status = 'idle';
            })
            .addCase(restoreSession.rejected, (state, action) => {
                state.user = null;
                state.status = 'idle';
                state.error = action.error.message ?? 'Could not restore your session';
            })
            .addCase(login.pending, (state) => {
                state.status = 'saving';
                state.error = null;
            })
            .addCase(register.pending, (state) => {
                state.status = 'saving';
                state.error = null;
            })
            .addCase(login.fulfilled, (state, action) => {
                state.user = action.payload;
                state.status = 'idle';
            })
            .addCase(register.fulfilled, (state, action) => {
                state.user = action.payload;
                state.status = 'idle';
            })
            .addCase(login.rejected, (state, action) => {
                state.status = 'idle';
                state.error = action.error.message ?? 'Login failed';
            })
            .addCase(register.rejected, (state, action) => {
                state.status = 'idle';
                state.error = action.error.message ?? 'Registration failed';
            })
            .addCase(logout.rejected, (state, action) => {
                state.error = action.error.message ?? 'Sign out failed';
            })
            .addCase(logout.fulfilled, (state) => {
                state.user = null;
                state.error = null;
            });
    },
});

export const { clearAuthError } = authSlice.actions;
export default authSlice.reducer;
