import { takeLatest, call, put } from 'redux-saga/effects';
import { MOVIES_ENDPOINT } from '.././.././../api/apiUrls';
import axios from 'axios';
import {
  fetchMoviesRequest,
  fetchMoviesSuccess,
  fetchMoviesFailure,
} from './locationSetter.actions';
export function* fetchMovies(action) {
  try {
    console.log('Saga received payload:', action.payload);
    const city = action.payload;
    console.log('Fetching movies for city:', `${MOVIES_ENDPOINT}?city=${city}`);
    const response = yield call(axios.get, `${MOVIES_ENDPOINT}?city=${city}`);
    yield put(fetchMoviesSuccess(response.data));
  } catch (error) {
    yield put(fetchMoviesFailure(error));
  }
}

export function* movieSagas() {
  yield takeLatest(fetchMoviesRequest, fetchMovies);
}
