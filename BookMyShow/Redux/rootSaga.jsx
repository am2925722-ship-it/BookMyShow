import { all } from 'redux-saga/effects';
import { authSagas } from '../src/pages/loginPage/redux/login.sagas';
import { movieSagas } from '../src/pages/LocationSetterPage/redux/locationSetter.sagas';
import { movieSagas as moviesPageSagas } from '../src/pages/MoviesPage/redux/Movie.sagas';
export default function* rootSaga() {
  yield all([authSagas(), movieSagas(), moviesPageSagas()]);
}
