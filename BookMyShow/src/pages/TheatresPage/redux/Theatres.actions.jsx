import { createActions } from "redux-actions";

export const {
    fetchTheatresRequest,
    fetchTheatresSuccess,
    fetchTheatresFailure
} = createActions({
    FETCH_THEATRES_REQUEST: (payload) => (payload),
    FETCH_THEATRES_SUCCESS: (theatres) => theatres,
    FETCH_THEATRES_FAILURE: (error) => error,
});
