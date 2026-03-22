import { handleActions } from 'redux-actions';
import { setLocation, fetchMoviesSuccess } from './locationSetter.actions';

const initialState = {
  location: null,
  movies: [],
};

export const reducer = handleActions(
  {
    [setLocation]: (state, { payload }) => ({
      ...state,
      location: payload,
    }),

    [fetchMoviesSuccess]: (state, { payload }) => ({
      ...state,
      movies: payload,
    }),
  },
  initialState
);
