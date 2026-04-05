import React, { useRef } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import './Ticket.scss';

const Ticket = () => {
  const ticket = useSelector((state) => state.ticketDetail.ticketDetails);
  const ticketRef = useRef(null);
  const navigate = useNavigate();

  if (!ticket) {
    return (
      <div className="ticket-page">
        <div className="ticket-page__loading">
          <div className="ticket-page__spinner" />
          <p>Fetching your ticket...</p>
        </div>
      </div>
    );
  }

  const {
    id,
    movieTitle,
    showStartTime,
    seatNumbers = [],
    auditoriumName,
    theaterName,
  } = ticket;

  const showDate = showStartTime ? new Date(showStartTime) : null;

  const dateStr = showDate
    ? showDate.toLocaleDateString('en-IN', {
        weekday: 'short',
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      })
    : '—';

  const timeStr = showDate
    ? showDate.toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      })
    : '—';

  const bookingId = `BMS${String(id).padStart(8, '0')}`;

  return (
    <div className="ticket-page">
      {/* ── top nav strip ── */}
      <div className="ticket-page__nav">
        <span className="ticket-page__nav-logo">
          book<em>my</em>show
        </span>
        <span className="ticket-page__nav-tag">🎉 Booking Confirmed</span>
      </div>

      {/* ── main card ── */}
      <div className="ticket-page__wrapper" ref={ticketRef}>
        {/* header banner */}
        <div className="ticket-card__banner">
          <div className="ticket-card__banner-bg" />
          <div className="ticket-card__banner-content">
            <div className="ticket-card__confirmed-badge">
              <svg viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="12" fill="#21c55d" />
                <path
                  d="M7 12.5l3.5 3.5 6.5-7"
                  stroke="#fff"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>Booking Confirmed</span>
            </div>
            <h1 className="ticket-card__movie-title">{movieTitle}</h1>
            <div className="ticket-card__chips">
              <span className="chip chip--ua">U/A</span>
              <span className="chip chip--lang">Hindi</span>
              <span className="chip chip--format">2D</span>
            </div>
          </div>
        </div>

        {/* perforated divider */}
        <div className="ticket-card__perf">
          <div className="ticket-card__perf-circle ticket-card__perf-circle--left" />
          <div className="ticket-card__perf-dots" />
          <div className="ticket-card__perf-circle ticket-card__perf-circle--right" />
        </div>

        {/* body */}
        <div className="ticket-card__body">
          {/* theatre + date row */}
          <div className="ticket-card__row">
            <div className="ticket-card__field">
              <span className="ticket-card__label">
                <svg viewBox="0 0 16 16" fill="none">
                  <path
                    d="M2 3h12v10H2z"
                    stroke="currentColor"
                    strokeWidth="1.3"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M5 3V1M11 3V1M2 7h12"
                    stroke="currentColor"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                  />
                </svg>
                Date &amp; Time
              </span>
              <span className="ticket-card__value">
                {dateStr}
                <em>{timeStr}</em>
              </span>
            </div>
            <div className="ticket-card__field">
              <span className="ticket-card__label">
                <svg viewBox="0 0 16 16" fill="none">
                  <path
                    d="M8 1.5C5.515 1.5 3.5 3.515 3.5 6c0 3.5 4.5 8.5 4.5 8.5s4.5-5 4.5-8.5c0-2.485-2.015-4.5-4.5-4.5z"
                    stroke="currentColor"
                    strokeWidth="1.3"
                  />
                  <circle
                    cx="8"
                    cy="6"
                    r="1.5"
                    stroke="currentColor"
                    strokeWidth="1.3"
                  />
                </svg>
                Cinema
              </span>
              <span className="ticket-card__value">
                {theaterName}
                <em>{auditoriumName}</em>
              </span>
            </div>
          </div>

          {/* seats */}
          <div className="ticket-card__seats-block">
            <span className="ticket-card__label">
              <svg viewBox="0 0 16 16" fill="none">
                <rect
                  x="2"
                  y="5"
                  width="5"
                  height="7"
                  rx="1"
                  stroke="currentColor"
                  strokeWidth="1.3"
                />
                <rect
                  x="9"
                  y="5"
                  width="5"
                  height="7"
                  rx="1"
                  stroke="currentColor"
                  strokeWidth="1.3"
                />
                <path
                  d="M4 5V3M12 5V3"
                  stroke="currentColor"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                />
              </svg>
              Seats ({seatNumbers.length})
            </span>
            <div className="ticket-card__seat-pills">
              {seatNumbers.map((seat) => (
                <span key={seat} className="seat-pill">
                  {seat}
                </span>
              ))}
            </div>
          </div>

          {/* booking id */}
          <div className="ticket-card__booking-id">
            <span className="ticket-card__label">Booking ID</span>
            <span className="ticket-card__bid">{bookingId}</span>
          </div>
        </div>

        {/* perforated divider 2 */}
        <div className="ticket-card__perf">
          <div className="ticket-card__perf-circle ticket-card__perf-circle--left" />
          <div className="ticket-card__perf-dots" />
          <div className="ticket-card__perf-circle ticket-card__perf-circle--right" />
        </div>

        {/* QR section */}
        <div className="ticket-card__qr-section">
          <div className="ticket-card__qr-box">
            {/* SVG mock QR */}
            <svg
              className="ticket-card__qr-svg"
              viewBox="0 0 80 80"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* top-left finder */}
              <rect x="4" y="4" width="22" height="22" rx="2" fill="#1a1a2e" />
              <rect x="8" y="8" width="14" height="14" rx="1" fill="#fff" />
              <rect x="11" y="11" width="8" height="8" rx="1" fill="#1a1a2e" />
              {/* top-right finder */}
              <rect x="54" y="4" width="22" height="22" rx="2" fill="#1a1a2e" />
              <rect x="58" y="8" width="14" height="14" rx="1" fill="#fff" />
              <rect x="61" y="11" width="8" height="8" rx="1" fill="#1a1a2e" />
              {/* bottom-left finder */}
              <rect x="4" y="54" width="22" height="22" rx="2" fill="#1a1a2e" />
              <rect x="8" y="58" width="14" height="14" rx="1" fill="#fff" />
              <rect x="11" y="61" width="8" height="8" rx="1" fill="#1a1a2e" />
              {/* data dots */}
              {[
                32, 36, 40, 44, 48, 32, 40, 48, 36, 44, 32, 36, 44, 48, 40, 36,
                32, 48,
              ].map((x, i) => (
                <rect
                  key={i}
                  x={x}
                  y={4 + (i % 6) * 12}
                  width="4"
                  height="4"
                  rx="0.5"
                  fill="#1a1a2e"
                />
              ))}
              {[32, 36, 40, 44, 48, 36, 44, 32, 40, 48].map((x, i) => (
                <rect
                  key={`b${i}`}
                  x={x}
                  y={56 + (i % 3) * 8}
                  width="4"
                  height="4"
                  rx="0.5"
                  fill="#1a1a2e"
                />
              ))}
              {[4, 8, 12, 16, 20].map((y, i) => (
                <rect
                  key={`r${i}`}
                  x={32 + i * 4}
                  y={32}
                  width="4"
                  height="4"
                  rx="0.5"
                  fill="#e31837"
                />
              ))}
            </svg>
          </div>
          <p className="ticket-card__qr-hint">
            Show this QR at the cinema entrance
          </p>
        </div>

        {/* footer */}
        <div className="ticket-card__footer">
          <p>
            Powered by <strong>BookMyShow</strong> · Have a great show! 🍿
          </p>
        </div>
      </div>

      {/* action buttons */}
      <div className="ticket-page__actions">
        <button className="ticket-page__btn ticket-page__btn--primary">
          <svg viewBox="0 0 20 20" fill="none">
            <path
              d="M3 10l7 7 7-7M10 17V3"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Download Ticket
        </button>
        <button
          className="ticket-page__btn ticket-page__btn--secondary"
          onClick={() => navigate('/')}
        >
          <svg viewBox="0 0 20 20" fill="none">
            <path
              d="M13 2H7a2 2 0 00-2 2v12a2 2 0 002 2h6a2 2 0 002-2V4a2 2 0 00-2-2z"
              stroke="currentColor"
              strokeWidth="1.8"
            />
            <path
              d="M10 15v.5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          Go to Home
        </button>
      </div>
    </div>
  );
};

export default Ticket;
