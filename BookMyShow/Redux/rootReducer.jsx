import { combineReducers } from 'redux';
import { reducer as loginReducer } from '../src/pages/loginPage/redux/login.reducer';
import { reducer as locationReducer } from '../src/pages/LocationSetterPage/redux/locationSetter.reducer';
import { reducer as movieDetail } from '../src/pages/MoviesPage/redux/Movie.reducer';
import { reducer as theatresDetail } from '../src/pages/TheatresPage/redux/Theatres.reducer';
import { reducer as seatLayoutDetail } from '../src/pages/SeatLayoutPage/redux/SeatLayout.reducer';

export default combineReducers({
  login: loginReducer,
  location: locationReducer,
  movieDetail: movieDetail,
  theatresDetail: theatresDetail,
  seatLayoutDetail: seatLayoutDetail,
});
