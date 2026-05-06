import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface AuthState {
  user: any | null;
  token: string | null;
  refreshToken: string | null;
}

const getInitialAuth = (): AuthState => {
  if (typeof window === 'undefined') return { user: null, token: null, refreshToken: null };
  
  try {
    const user = localStorage.getItem('gfi_user');
    const token = localStorage.getItem('gfi_token');
    const refreshToken = localStorage.getItem('gfi_refresh_token');
    return {
      user: user ? JSON.parse(user) : null,
      token: token || null,
      refreshToken: refreshToken || null,
    };
  } catch (error) {
    return { user: null, token: null, refreshToken: null };
  }
};

const authSlice = createSlice({
  name: 'auth',
  initialState: getInitialAuth(),
  reducers: {
    setCredentials: (
      state,
      action: PayloadAction<{ user: any; accessToken: string; refreshToken: string }>
    ) => {
      const { user, accessToken, refreshToken } = action.payload;
      state.user = user;
      state.token = accessToken;
      state.refreshToken = refreshToken;
      
      localStorage.setItem('gfi_user', JSON.stringify(user));
      localStorage.setItem('gfi_token', accessToken);
      localStorage.setItem('gfi_refresh_token', refreshToken);
      
      document.cookie = `gfi_admin_auth=true; path=/; max-age=86400; SameSite=Lax`;
    },
    updateToken: (state, action: PayloadAction<{ accessToken: string; refreshToken: string }>) => {
      const { accessToken, refreshToken } = action.payload;
      state.token = accessToken;
      state.refreshToken = refreshToken;
      localStorage.setItem('gfi_token', accessToken);
      localStorage.setItem('gfi_refresh_token', refreshToken);
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.refreshToken = null;
      
      localStorage.removeItem('gfi_user');
      localStorage.removeItem('gfi_token');
      localStorage.removeItem('gfi_refresh_token');
      
      document.cookie = `gfi_admin_auth=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT`;
    },
  },
});

export const { setCredentials, logout, updateToken } = authSlice.actions;

export default authSlice.reducer;

export const selectCurrentUser = (state: { auth: AuthState }) => state.auth.user;
export const selectCurrentToken = (state: { auth: AuthState }) => state.auth.token;
export const selectRefreshToken = (state: { auth: AuthState }) => state.auth.refreshToken;
