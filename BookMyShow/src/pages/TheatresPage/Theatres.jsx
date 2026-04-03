import React, { useState, useCallback, useMemo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  getNextSevenDaysDetailed,
  getCurrentDateString,
  monthMapping,
} from '../../utility/helper';
import { useNavigate } from 'react-router-dom';
import { fetchTheatresRequest } from './redux/Theatres.actions';
import LoginPopup from '../loginPage/LoginPopup';
import { fetchSeatLayoutRequest } from '../SeatLayoutPage/redux/SeatLayout.actions';
import './Theatres.scss';
const Theatres = () => {
  const [showLoginModal, setShowLoginModal] = useState(false);
  const { theatresDetails, loading } = useSelector(
    (state) => state.theatresDetail
  );
  const { movieDetails } = useSelector((state) => state.movieDetail);
  console.log(
    'Theatres component - theatresDetails from Redux:',
    theatresDetails
  );
  console.log('Theatres component - movieDetails from Redux:', movieDetails);
  const { user } = useSelector((state) => state.login);
  const { seatLayoutDetails } = useSelector((state) => state.seatLayoutDetail);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Memoize next seven days to avoid recalculation
  const nextSevenDays = useMemo(
    () => getNextSevenDaysDetailed(getCurrentDateString()),
    []
  );

  const dateHandler = useCallback(
    ({ date, month, year }) => {
      const monthNumber = monthMapping[month];
      dispatch(
        fetchTheatresRequest({
          movieId: movieDetails.id,
          dateString: `${year}${monthNumber}${date.toString().padStart(2, '0')}`,
        })
      );
    },
    [dispatch, movieDetails?.id]
  );

  const bookHandler = (showId) => {
    if (!user) {
      setShowLoginModal(true);
      return;
    }
    console.log('Selected show ID:', showId);
    dispatch(fetchSeatLayoutRequest({ showId }));
    console.log('Navigating to seat layout for show:', showId);
    navigate(`/seat-layout/${showId}`);
  };

  const formatShowTime = useCallback((startTime) => {
    return new Date(startTime).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });
  }, []);

  if (loading) {
    return <div>Loading theatres...</div>;
  }
  return (
    <div className="theatre-page">
      <div className="dates-container">
        {nextSevenDays.map((day, index) => (
          <span
            key={index}
            className="date-item"
            onClick={() => dateHandler(day)}
          >
            <p>{day.day}</p>
            <p>{day.date}</p>
            <p>{day.month}</p>
          </span>
        ))}
      </div>
      {theatresDetails ? (
        <>
          {' '}
          <div className="theatre-container">
            <div className="movie-container">
              <h3 className="movie-title">{movieDetails?.movieName}</h3>
              <p>Movie runtime : {movieDetails?.durationInMinutes} minutes</p>
              <p>{movieDetails.genre}</p>
            </div>
          </div>
          <div className="theatres-info">
            {theatresDetails.map((theatre) => (
              <div key={theatre.id} className="theatre-card">
                <div className="theatre-details">
                  <h4>{theatre.theatreName}</h4>
                  <p>{theatre.address}</p>
                </div>

                {theatre.auditoriums.map((auditorium) => (
                  <div key={auditorium.id} className="auditorium-card">
                    <div className="shows-container">
                      {auditorium.showDTOS.map((show) => (
                        <div
                          key={show.id}
                          className="show-card"
                          onClick={() => bookHandler(show.id)}
                        >
                          <p>{auditorium.auditoriumName}</p>
                          <p>{formatShowTime(show.startTime)}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </>
      ) : (
        <div>No theatres data available</div>
      )}
      {showLoginModal && (
        <LoginPopup
          onClose={() => setShowLoginModal(false)}
          onSuccess={() => setShowLoginModal(false)}
        />
      )}
    </div>
  );
};

export default Theatres;
