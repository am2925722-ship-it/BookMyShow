export const API_BASE_URL = 'http://localhost:8080/';

// login and registration endpoints
export const CREATE_USER_ENDPOINT = `${API_BASE_URL}create-account`;
export const LOGIN_ENDPOINT = `${API_BASE_URL}login`;

// Movie-related endpoints
export const MOVIES_ENDPOINT = `${API_BASE_URL}explore/home`;
export const MOVIE_DETAILS_ENDPOINT = `${API_BASE_URL}explore/movie/`;

//Theatre-related endpoints
export const THEATRES_ENDPOINT = `${API_BASE_URL}buyticket/`;

// Seat layout and booking endpoints
export const SEAT_LAYOUT_ENDPOINT = `${API_BASE_URL}seats-layout/`;

// Ticket-related endpoints
export const BOOK_TICKET_ENDPOINT = `${API_BASE_URL}book-tickets`;
