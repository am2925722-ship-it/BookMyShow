import { combineReducers } from 'redux';
import { reducer as loginReducer } from '../pages/loginPage/redux/login.reducer';
import { reducer as locationReducer } from '../pages/LocationSetterPage/redux/locationSetter.reducer';
import { reducer as movieDetail } from '../pages/MoviesPage/redux/Movie.reducer';
import { reducer as theatresDetail } from '../pages/TheatresPage/redux/Theatres.reducer';
import { reducer as seatLayoutDetail } from '../pages/SeatLayoutPage/redux/SeatLayout.reducer';
import { reducer as ticketDetail } from '../pages/TicketPage/redux/Ticket.reducer';
export default combineReducers({
  login: loginReducer,
  location: locationReducer,
  movieDetail: movieDetail,
  theatresDetail: theatresDetail,
  seatLayoutDetail: seatLayoutDetail,
  ticketDetail: ticketDetail,
});
