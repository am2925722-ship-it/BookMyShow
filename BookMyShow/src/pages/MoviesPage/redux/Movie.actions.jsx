import { createActions } from "redux-actions";

export const {
    fetchMovieDetailsRequest,
    fetchMovieDetailsSuccess,
    fetchMovieDetailsFailure
} = createActions({
    FETCH_MOVIE_DETAILS_REQUEST: (movieId) => movieId,
    FETCH_MOVIE_DETAILS_SUCCESS: (movieDetails) => movieDetails,
    FETCH_MOVIE_DETAILS_FAILURE: (error) => error,
});