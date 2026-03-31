import { fetchSeatLayoutRequest, fetchSeatLayoutSuccess, fetchSeatLayoutFailure } from "./SeatLayout.actions";

const initialState = {
    seatLayout: null,
    loading: false,
    error: null,
};

export const reducer = (state = initialState, action) => {
    switch (action.type) {
        case fetchSeatLayoutRequest.toString():
            return {
                ...state,
                loading: true,
                error: null,
            };
        case fetchSeatLayoutSuccess.toString():
            return {
                ...state,
                loading: false,
                seatLayout: action.payload,
            };
        case fetchSeatLayoutFailure.toString():
            return {
                ...state,
                loading: false,
                error: action.payload,
            };
        default:
            return state;
    }
}