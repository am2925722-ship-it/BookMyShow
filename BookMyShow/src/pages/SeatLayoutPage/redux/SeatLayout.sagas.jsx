import { takeLatest, put, call } from 'redux-saga/effects';
import axios from 'axios';
import { SEAT_LAYOUT_ENDPOINT } from '../../../api/apiUrls';
import {
  fetchSeatLayoutRequest,
  fetchSeatLayoutSuccess,
  fetchSeatLayoutFailure,
} from './SeatLayout.actions';

function* fetchSeatLayoutSaga({ payload }) {
  const { showId } = payload;
  console.log('Fetching seat layout for show ID:', showId);
  try {
    const response = yield call(axios.get, `${SEAT_LAYOUT_ENDPOINT}${showId}`);
    console.log('Received seat layout response:', response.data);
    yield put(fetchSeatLayoutSuccess(response.data));
  } catch (error) {
    yield put(fetchSeatLayoutFailure(error));
  }
}

export function* seatLayoutSagas() {
  yield takeLatest(fetchSeatLayoutRequest, fetchSeatLayoutSaga);
}
