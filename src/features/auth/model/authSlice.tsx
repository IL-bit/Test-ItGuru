import { createSlice } from '@reduxjs/toolkit';
import { loginThunk } from './authThunk';

interface AuthState {
  isAuth: boolean;
  accessToken: string;
  refreshToken: string;
  error: string;
}

const getToken = () =>
  localStorage.getItem('accessToken') ||
  sessionStorage.getItem('accessToken') ||
  '';

const initialState: AuthState = {
  isAuth: !!getToken(),
  accessToken: getToken(),
  refreshToken:
    localStorage.getItem('refreshToken') ||
    sessionStorage.getItem('refreshToken') ||
    '',
  error: '',
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout(state) {
      state.isAuth = false;
      state.accessToken = '';
      state.refreshToken = '';

      localStorage.clear();
      sessionStorage.clear();
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginThunk.fulfilled, (state, action) => {
        state.isAuth = true;
        state.accessToken = action.payload.accessToken;
        state.refreshToken = action.payload.refreshToken;
      })
      .addCase(loginThunk.rejected, (state, action) => {
        state.isAuth = false;
        state.error = action.payload || 'Ошибка';
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;