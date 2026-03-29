import { takeLatest, call, put } from "redux-saga/effects";
import axios from "axios";
import { THEATRES_ENDPOINT } from "../../../api/apiUrls";
import { fetchTheatresRequest, fetchTheatresSuccess, fetchTheatresFailure } from "./Theatres.actions";

function* fetchTheatresSaga({ payload }) {
    console.log("Saga received payload:", payload);
    const { movieId, dateString, feature } = payload;

    try {
        let url = `${THEATRES_ENDPOINT}${movieId}/${dateString}`;

        if (feature) {
            url += `?feature=${feature}`;
        }

        const response = yield call(axios.get, url);
        yield put(fetchTheatresSuccess(response.data));

    } catch (error) {
        yield put(fetchTheatresFailure(error));
    }
}

export function* theatresSagas() {
    yield takeLatest(fetchTheatresRequest, fetchTheatresSaga);
}
