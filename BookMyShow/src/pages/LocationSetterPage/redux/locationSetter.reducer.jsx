import { handleActions } from 'redux-actions';
import {
  setLocation,
  fetchMoviesRequest,
  fetchMoviesSuccess,
  fetchMoviesFailure,
} from './locationSetter.actions';

const initialState = {
  location: null,
  movies: [],
  loading: false,
};

export const reducer = handleActions(
  {
    [setLocation]: (state, { payload }) => ({
      ...state,
      location: payload,
    }),

    [fetchMoviesRequest]: (state) => ({
      ...state,
      loading: true,
    }),

    [fetchMoviesSuccess]: (state, { payload }) => ({
      ...state,
      loading: false,
      movies: payload,
    }),

    [fetchMoviesFailure]: (state) => ({
      ...state,
      loading: false,
    }),
  },
  initialState
);
