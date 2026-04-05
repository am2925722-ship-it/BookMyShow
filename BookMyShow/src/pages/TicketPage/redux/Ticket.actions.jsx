import { createActions } from 'redux-actions';

export const { fetchTicketRequest, fetchTicketSuccess, fetchTicketFailure } =
  createActions({
    FETCH_TICKET_REQUEST: (payload) => payload,
    FETCH_TICKET_SUCCESS: (ticket) => ticket,
    FETCH_TICKET_FAILURE: (error) => error,
  });
