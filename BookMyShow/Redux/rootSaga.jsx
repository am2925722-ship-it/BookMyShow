import { all } from 'redux-saga/effects';
import { authSagas } from '../src/pages/loginPage/redux/login.sagas';
import { movieSagas } from '../src/pages/LocationSetterPage/redux/locationSetter.sagas';
import { movieSagas as moviesPageSagas } from '../src/pages/MoviesPage/redux/Movie.sagas';
import { theatresSagas } from '../src/pages/TheatresPage/redux/Theatres.sagas';
import { seatLayoutSagas } from '../src/pages/SeatLayoutPage/redux/SeatLayout.sagas';

export default function* rootSaga() {
  yield all([
    authSagas(),
    movieSagas(),
    moviesPageSagas(),
    theatresSagas(),
    seatLayoutSagas(),
  ]);
}
