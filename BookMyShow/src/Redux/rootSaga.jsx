import { all } from 'redux-saga/effects';
import { authSagas } from '../pages/loginPage/redux/login.sagas';
import { movieSagas } from '../pages/LocationSetterPage/redux/locationSetter.sagas';
import { movieSagas as moviesPageSagas } from '../pages/MoviesPage/redux/Movie.sagas';
import { theatresSagas } from '../pages/TheatresPage/redux/Theatres.sagas';
import { seatLayoutSagas } from '../pages/SeatLayoutPage/redux/SeatLayout.sagas';
import { watchFetchTicket } from '../pages/TicketPage/redux/Ticket.sagas';

export default function* rootSaga() {
  yield all([
    authSagas(),
    movieSagas(),
    moviesPageSagas(),
    theatresSagas(),
    seatLayoutSagas(),
    watchFetchTicket(),
  ]);
}
