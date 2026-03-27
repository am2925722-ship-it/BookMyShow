import { fetchMovieDetailsFailure,
    fetchMovieDetailsSuccess,
    fetchMovieDetailsRequest
 } from "./Movie.actions";

const initialState = {
    movieDetails: null,
    loading: false,
    error: null,
};

export const reducer = (state = initialState, action) => {
    switch (action.type) {
        case fetchMovieDetailsRequest.toString():
            return {
                ...state,
                loading: true,
                error: null,
            };
        case fetchMovieDetailsSuccess.toString():
            return {
                ...state,
                loading: false,
                movieDetails: action.payload,
            };
        case fetchMovieDetailsFailure.toString():
            return {
                ...state,
                loading: false,
                error: action.payload,
            };  
        default:
            return state;
    }   
};
