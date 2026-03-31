import { createActions } from "redux-actions";

export const { fetchSeatLayoutRequest, fetchSeatLayoutSuccess, fetchSeatLayoutFailure } = createActions(
    {
        FETCH_SEAT_LAYOUT_REQUEST: (payload) => payload,
        FETCH_SEAT_LAYOUT_SUCCESS: (seatLayout) => seatLayout,
        FETCH_SEAT_LAYOUT_FAILURE: (error) => error,
    }
);
