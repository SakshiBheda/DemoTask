import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {AuthState, User} from '../types';
import {mockUsers, storedUsers} from '../data/mockUsers';

const initialState: AuthState = {
  isAuthenticated: false,
  user: null,
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginStart: state => {
      state.loading = true;
      state.error = null;
    },
    loginSuccess: (state, action: PayloadAction<User>) => {
      state.isAuthenticated = true;
      state.user = action.payload;
      state.loading = false;
      state.error = null;
    },
    loginFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
    signupStart: state => {
      state.loading = true;
      state.error = null;
    },
    signupSuccess: (state, action: PayloadAction<User>) => {
      state.isAuthenticated = true;
      state.user = action.payload;
      state.loading = false;
      state.error = null;
    },
    signupFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
    logout: state => {
      state.isAuthenticated = false;
      state.user = null;
      state.error = null;
    },
    clearError: state => {
      state.error = null;
    },
  },
});

export const {
  loginStart,
  loginSuccess,
  loginFailure,
  signupStart,
  signupSuccess,
  signupFailure,
  logout,
  clearError,
} = authSlice.actions;

// Thunk actions for login and signup
export const login =
  (email: string, password: string) => (dispatch: any) => {
    dispatch(loginStart());
    setTimeout(() => {
      const user = [...mockUsers, ...storedUsers].find(
        u => u.email === email && u.password === password,
      );
      if (user) {
        dispatch(loginSuccess(user));
      } else {
        dispatch(loginFailure('Invalid email or password'));
      }
    }, 500);
  };

export const signup =
  (name: string, email: string, password: string) => (dispatch: any) => {
    dispatch(signupStart());
    setTimeout(() => {
      const existingUser = [...mockUsers, ...storedUsers].find(
        u => u.email === email,
      );
      if (existingUser) {
        dispatch(signupFailure('Email already exists'));
      } else {
        const newUser: User = {
          id: Date.now().toString(),
          name,
          email,
          password,
        };
        storedUsers.push(newUser);
        dispatch(signupSuccess(newUser));
      }
    }, 500);
  };

export default authSlice.reducer;
