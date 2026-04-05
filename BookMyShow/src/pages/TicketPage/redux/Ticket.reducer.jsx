import {
  fetchTicketRequest,
  fetchTicketSuccess,
  fetchTicketFailure,
} from './Ticket.actions';

const initialState = {
  ticketDetails: null,
  loading: false,
  error: null,
};

export const reducer = (state = initialState, action) => {
  switch (action.type) {
    case fetchTicketRequest.toString():
      return {
        ...state,
        loading: true,
        error: null,
      };
    case fetchTicketSuccess.toString():
      return {
        ...state,
        loading: false,
        ticketDetails: action.payload,
      };
    case fetchTicketFailure.toString():
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    default:
      return state;
  }
};
