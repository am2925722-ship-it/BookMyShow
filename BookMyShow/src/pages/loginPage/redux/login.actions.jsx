import { createActions } from 'redux-actions';

export const {
  createUserRequest,
  createUserSuccess,
  createUserFailure,
  loginUserRequest,
  loginUserSuccess,
  loginUserFailure,
  logoutUserSuccess,
} = createActions({
  CREATE_USER_REQUEST: (payload) => payload,
  CREATE_USER_SUCCESS: (payload) => payload,
  CREATE_USER_FAILURE: (error) => error,

  LOGIN_USER_REQUEST: (payload) => payload,
  LOGIN_USER_SUCCESS: (payload) => payload,
  LOGIN_USER_FAILURE: (error) => error,

  LOGOUT_USER_SUCCESS: () => ({}),
});
