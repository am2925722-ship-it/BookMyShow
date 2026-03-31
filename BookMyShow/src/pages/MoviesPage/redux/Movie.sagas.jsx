import { takeLatest, call, put } from 'redux-saga/effects';
import axios from 'axios';
import { MOVIE_DETAILS_ENDPOINT } from '../../../api/apiUrls';
import {
  fetchMovieDetailsRequest,
  fetchMovieDetailsSuccess,
  fetchMovieDetailsFailure,
} from './Movie.actions';

function* fetchMovieDetailsSaga({ payload }) {
  try {
    const response = yield call(
      axios.get,
      `${MOVIE_DETAILS_ENDPOINT}${payload}`
    );
    yield put(fetchMovieDetailsSuccess(response.data));
  } catch (error) {
    yield put(fetchMovieDetailsFailure(error));
  }
}

export function* movieSagas() {
  yield takeLatest(fetchMovieDetailsRequest, fetchMovieDetailsSaga);
}
