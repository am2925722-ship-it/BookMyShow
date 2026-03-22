import { handleActions } from 'redux-actions';
import {
  createUserRequest,
  createUserSuccess,
  createUserFailure,
  loginUserRequest,
  loginUserSuccess,
  loginUserFailure,
} from './login.actions';

const initialState = {
  user: null,
  loading: false,
  error: null,
};

export const reducer = handleActions(
  {
    [createUserRequest]: (state) => ({
      ...state,
      loading: true,
      error: null,
    }),

    [createUserSuccess]: (state, { payload }) => ({
      ...state,
      loading: false,
      user: payload,
    }),

    [createUserFailure]: (state, { payload }) => ({
      ...state,
      loading: false,
      error: payload,
    }),

    [loginUserRequest]: (state) => ({
      ...state,
      loading: true,
      error: null,
    }),

    [loginUserSuccess]: (state, { payload }) => ({
      ...state,
      loading: false,
      user: payload,
    }),

    [loginUserFailure]: (state, { payload }) => ({
      ...state,
      loading: false,
      error: payload,
    }),
  },
  initialState
);
