import { takeLatest, call, put } from 'redux-saga/effects';
import axios from 'axios';
import {
  fetchTicketSuccess,
  fetchTicketFailure,
  fetchTicketRequest,
} from './Ticket.actions';
import { BOOK_TICKET_ENDPOINT } from '../../../api/apiUrls';

function* fetchTicketSaga(action) {
  try {
    console.log('Saga received payload:', action.payload);
    const response = yield call(
      axios.post,
      BOOK_TICKET_ENDPOINT,
      action.payload
    );
    console.log('Received ticket response:', response.data);
    yield put(fetchTicketSuccess(response.data));
  } catch (error) {
    yield put(fetchTicketFailure(error.message));
  }
}

export function* watchFetchTicket() {
  yield takeLatest(fetchTicketRequest, fetchTicketSaga);
}
