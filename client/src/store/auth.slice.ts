import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { api } from '../api';

interface AuthState {
  token?: string;
  username?: string;
}

const initial: AuthState = {
  token: localStorage.getItem('token') || undefined,
  username: localStorage.getItem('username') || undefined,
};

export const login = createAsyncThunk('auth/login', async (payload: {username:string,password:string}) => {
  return api<{ token:string, username:string }>('/auth/login', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
});

export const registerUser = createAsyncThunk('auth/register', async (payload: {username:string,password:string}) => {
  return api('/auth/register', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
});

const slice = createSlice({
  name: 'auth',
  initialState: initial,
  reducers: {
    logout(state) {
      state.token = undefined;
      state.username = undefined;
      localStorage.removeItem('token');
      localStorage.removeItem('username');
    }
  },
  extraReducers: (b) => {
    b.addCase(login.fulfilled, (s,a)=>{
      s.token = a.payload.token;
      s.username = a.payload.username;
      localStorage.setItem('token', a.payload.token);
      localStorage.setItem('username', a.payload.username);
    });
  }
});

export const { logout } = slice.actions;
export default slice.reducer;
