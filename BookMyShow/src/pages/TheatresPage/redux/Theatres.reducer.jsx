import {
    fetchTheatresRequest,
    fetchTheatresSuccess,
    fetchTheatresFailure
} from "./Theatres.actions";

const initialState = {
    theatresDetails: null,
    loading: false,
    error: null,
};

export const reducer = (state = initialState, action) => {
    switch (action.type) {
        case fetchTheatresRequest.toString():
            return {
                ...state,
                loading: true,
                error: null,
            };
        case fetchTheatresSuccess.toString():
            return {
                ...state,
                loading: false,
                theatresDetails: action.payload,
            };
        case fetchTheatresFailure.toString():
            return {
                ...state,
                loading: false,
                error: action.payload,
            };
        default:
            return state;
    }
};
