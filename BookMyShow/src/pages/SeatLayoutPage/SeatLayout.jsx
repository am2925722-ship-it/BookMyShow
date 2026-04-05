import React, { useState, useEffect } from 'react';
import './SeatLayout.scss';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTicketRequest } from '../TicketPage/redux/Ticket.actions';
import SeatLayoutShimmer from '../../component/shimmer/SeatLayoutShimmer';

const ROW_LABELS = [
  'A',
  'B',
  'C',
  'D',
  'E',
  'F',
  'G',
  'H',
  'I',
  'J',
  'K',
  'L',
  'M',
  'N',
  'O',
  'P',
  'Q',
];

const SEAT_TYPE_LABELS = {
  GOLD: 'Gold',
  PLATINUM: 'Platinum',
  SILVER: 'Silver',
};

const SeatLayout = () => {
  const { seatLayout, loading } = useSelector(
    (state) => state.seatLayoutDetail
  );
  const { theatresDetails } = useSelector((state) => state.theatresDetail);
  const { movieDetails } = useSelector((state) => state.movieDetail);
  const { user } = useSelector((state) => state.login);

  const [selectedSeats, setSelectedSeats] = useState(new Set());
  const [isSeatsSelected, setIsSeatsSelected] = useState(false);
  const [noOfSeats, setNoOfSeats] = useState(0);
  const [listOfSelectedSeat, setListOfSelectedSeat] = useState([]);

  const { showId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const noOfSeatsHandler = [1, 2, 3, 4, 5, 6];
  const showSeats = seatLayout?.showSeats || [];

  // Redirect to home if no seat layout context
  useEffect(() => {
    if (!loading && !seatLayout) {
      navigate('/');
    }
  }, [loading, seatLayout, navigate]);

  const sections = showSeats.reduce((acc, seat) => {
    if (!acc[seat.seatType]) acc[seat.seatType] = {};
    if (!acc[seat.seatType][seat.row]) acc[seat.seatType][seat.row] = [];
    acc[seat.seatType][seat.row].push(seat);
    return acc;
  }, {});

  const showDetails =
    (theatresDetails || []).flatMap((theatre) =>
      theatre.auditoriums.flatMap((auditorium) =>
        auditorium.showDTOS
          .filter((show) => show.id === Number(showId))
          .map((show) => ({
            showId: show.id,
            startTime: show.startTime,
            endTime: show.endTime,
            auditoriumId: auditorium.id,
            auditoriumName: auditorium.auditoriumName,
            features: auditorium.features,
            theatreId: theatre.id,
            theatreName: theatre.theatreName,
            address: theatre.address,
            cityName: theatre.cityName,
          }))
      )
    )[0] ?? null;

  const toggleSeat = (seat, seatId) => {
    if (seat.showSeatStatus === 'BOOKED') return;

    if (selectedSeats.has(seat.id)) {
      setSelectedSeats((prev) => {
        const next = new Set(prev);
        next.delete(seat.id);
        return next;
      });
      setListOfSelectedSeat((prevList) =>
        prevList.filter((id) => id !== seatId)
      );
    } else {
      if (noOfSeats > 0 && selectedSeats.size >= noOfSeats) return;
      setSelectedSeats((prev) => {
        const next = new Set(prev);
        next.add(seat.id);
        return next;
      });
      setListOfSelectedSeat((prevList) => [...prevList, seatId]);
    }
  };

  const selectedList = [...selectedSeats]
    .map((id) => showSeats.find((s) => s.id === id))
    .filter(Boolean);

  const totalPrice = selectedList.reduce((sum, s) => sum + s.price, 0);

  let rowCounter = 0;

  const SeatPopup = () => (
    <>
      <div className="seat-popup-backdrop" onClick={() => navigate(-1)} />
      <div className="seat-popup">
        <button className="seat-popup__back" onClick={() => navigate(-1)}>
          ← Back
        </button>
        <h3>How many seats do you want to select?</h3>
        <div className="seat-popup__options">
          {noOfSeatsHandler.map((num) => (
            <button
              key={num}
              className={`seat-popup__option ${noOfSeats === num ? 'seat-popup__option--selected' : ''}`}
              onClick={() => setNoOfSeats(num)}
            >
              {num}
            </button>
          ))}
        </div>
        <button
          className="proceed-btn"
          onClick={() => setIsSeatsSelected(true)}
        >
          Proceed
        </button>
      </div>
    </>
  );

  const bookHandler = () => {
    dispatch(
      fetchTicketRequest({
        showId,
        userId: user.id,
        showSeatIds: listOfSelectedSeat,
      })
    );
    navigate('/ticket');
  };

  if (loading) return <SeatLayoutShimmer />;
  return !isSeatsSelected ? (
    <SeatPopup />
  ) : (
    <div className="seat-layout">
      <div className="seat-layout__header">
        <div className="seat-layout__header-left">
          <h2 className="seat-layout__movie-title">
            {movieDetails?.movieName || 'Movie Title'}
          </h2>
          <p className="seat-layout__show-info">
            {showDetails
              ? `${showDetails.theatreName} | ${new Date(showDetails.startTime).toLocaleString()}`
              : 'Show Info'}
            {showDetails?.auditoriumName && ` | ${showDetails.auditoriumName}`}
          </p>
        </div>

        <div className="seat-layout__header-right">
          <p onClick={() => setIsSeatsSelected(false)}>
            {noOfSeats} seats selected
          </p>
        </div>
      </div>

      {/* Screen */}
      <div className="seat-layout__screen-wrapper">
        <div className="seat-layout__screen-bar" />
        <p className="seat-layout__screen-label">SCREEN</p>
      </div>

      {/* Sections */}
      {['GOLD', 'PLATINUM', 'SILVER'].map((type) => {
        if (!sections[type]) return null;
        const rowNums = Object.keys(sections[type])
          .map(Number)
          .sort((a, b) => a - b);

        return (
          <div key={type} className="seat-layout__section">
            <div className="seat-layout__section-header">
              {SEAT_TYPE_LABELS[type]} · ₹{sections[type][rowNums[0]][0].price}
            </div>

            <div className="seat-layout__rows">
              {rowNums.map((rowNum) => {
                const label = ROW_LABELS[rowCounter++] || rowNum;
                const seats = [...sections[type][rowNum]].sort(
                  (a, b) => a.seatColumn - b.seatColumn
                );

                return (
                  <div key={rowNum} className="seat-layout__row">
                    <span className="seat-layout__row-label">{label}</span>

                    <div className="seat-layout__seats">
                      {seats.map((seat) => {
                        const isSelected = selectedSeats.has(seat.id);
                        const isBooked = seat.showSeatStatus === 'BOOKED';
                        const colLabel = String(seat.seatColumn).padStart(
                          2,
                          '0'
                        );

                        let seatClass = 'seat-layout__seat';
                        if (isBooked) seatClass += ' seat-layout__seat--booked';
                        else if (isSelected)
                          seatClass += ' seat-layout__seat--selected';
                        else
                          seatClass += ` seat-layout__seat--${type.toLowerCase()}`;

                        return (
                          <button
                            key={seat.id}
                            className={seatClass}
                            onClick={() => toggleSeat(seat, seat.id)}
                            disabled={isBooked}
                          >
                            {colLabel}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}

      {/* Legend */}
      <div className="seat-layout__legend">
        {[
          { cls: 'gold', label: 'Gold' },
          { cls: 'platinum', label: 'Platinum' },
          { cls: 'silver', label: 'Silver' },
          { cls: 'selected', label: 'Selected' },
          { cls: 'booked', label: 'Booked' },
        ].map(({ cls, label }) => (
          <div key={cls} className="seat-layout__legend-item">
            <span
              className={`seat-layout__legend-dot seat-layout__legend-dot--${cls}`}
            />
            {label}
          </div>
        ))}
      </div>

      {/* Summary bar */}
      {selectedSeats.size > 0 && (
        <div className="seat-layout__summary">
          <span className="seat-layout__summary-info">
            <strong>{selectedSeats.size} seat(s)</strong> &nbsp;·&nbsp; ₹
            {totalPrice}
          </span>
          <button className="seat-layout__book-btn" onClick={bookHandler}>
            Book Tickets
          </button>
        </div>
      )}
    </div>
  );
};

export default SeatLayout;
