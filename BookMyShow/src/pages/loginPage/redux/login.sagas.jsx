import axios from 'axios';
import { takeLatest, call, put } from 'redux-saga/effects';
import {
  createUserRequest,
  createUserSuccess,
  createUserFailure,
  loginUserRequest,
  loginUserSuccess,
  loginUserFailure,
} from './login.actions';

import { CREATE_USER_ENDPOINT, LOGIN_ENDPOINT } from '.././.././../api/apiUrls';

function* createUserSaga({ payload }) {
  try {
    const response = yield call(axios.post, CREATE_USER_ENDPOINT, payload);

    yield put(createUserSuccess(response.data));
  } catch (error) {
    yield put(createUserFailure(error));
  }
}

function* loginUserSaga({ payload }) {
  try {
    const response = yield call(axios.post, LOGIN_ENDPOINT, payload);

    yield put(loginUserSuccess(response.data));
  } catch (error) {
    yield put(loginUserFailure(error));
  }
}

export function* authSagas() {
  yield takeLatest(createUserRequest, createUserSaga);
  yield takeLatest(loginUserRequest, loginUserSaga);
}
