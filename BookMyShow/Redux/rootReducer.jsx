import { combineReducers } from 'redux';
import { reducer as loginReducer } from '../src/pages/loginPage/redux/login.reducer';
import { reducer as locationReducer } from '../src/pages/LocationSetterPage/redux/locationSetter.reducer';

export default combineReducers({
  login: loginReducer,
  location: locationReducer,
});
