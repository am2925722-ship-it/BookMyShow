import { createActions } from 'redux-actions';

export const {
  setLocation,
  fetchMoviesRequest,
  fetchMoviesSuccess,
  fetchMoviesFailure,
} = createActions({
  SET_LOCATION: (location) => location,
  FETCH_MOVIES_REQUEST: (city) => city,
  FETCH_MOVIES_SUCCESS: (movies) => movies,
  FETCH_MOVIES_FAILURE: (error) => error,
});
