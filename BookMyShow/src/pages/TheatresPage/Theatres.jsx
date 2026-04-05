import React, { useState, useCallback, useMemo, useEffect } from 'react';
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
import TheatresShimmer from '../../component/shimmer/TheatresShimmer';
import './Theatres.scss';

const Theatres = () => {
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [selectedDateIdx, setSelectedDateIdx] = useState(0);

  const { theatresDetails, loading } = useSelector(
    (state) => state.theatresDetail
  );
  const { movieDetails } = useSelector((state) => state.movieDetail);
  const { user } = useSelector((state) => state.login);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Redirect to home if no movie context (direct URL access)
  useEffect(() => {
    if (!movieDetails) {
      navigate('/');
    }
  }, [movieDetails, navigate]);

  // Memoize next seven days to avoid recalculation
  const nextSevenDays = useMemo(
    () => getNextSevenDaysDetailed(getCurrentDateString()),
    []
  );

  const dateHandler = useCallback(
    (idx, { date, month, year }) => {
      setSelectedDateIdx(idx);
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
    dispatch(fetchSeatLayoutRequest({ showId }));
    navigate(`/seat-layout/${showId}`);
  };

  const formatShowTime = useCallback((startTime) => {
    return new Date(startTime).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });
  }, []);

  // Filter out theatres that have no shows for the selected date
  const visibleTheatres = useMemo(
    () =>
      (theatresDetails ?? []).filter((theatre) =>
        theatre.auditoriums.some((a) => a.showDTOS?.length > 0)
      ),
    [theatresDetails]
  );

  if (loading) return <TheatresShimmer />;

  return (
    <div className="theatre-page">
      {/* Date selector */}
      <div className="dates-container">
        {nextSevenDays.map((day, index) => (
          <span
            key={index}
            className={`date-item ${index === selectedDateIdx ? 'active-date' : ''}`}
            onClick={() => dateHandler(index, day)}
          >
            <p>{day.day}</p>
            <p>{day.date}</p>
            <p>{day.month}</p>
          </span>
        ))}
      </div>

      {/* Movie header */}
      <div className="theatre-container">
        <div className="movie-container">
          <h3 className="movie-title">{movieDetails?.movieName}</h3>
          <p>Movie runtime : {movieDetails?.durationInMinutes} minutes</p>
          <p>{movieDetails?.genre}</p>
        </div>
      </div>

      {/* Theatre list */}
      {visibleTheatres.length > 0 ? (
        <div className="theatres-info">
          {visibleTheatres.map((theatre) => (
            <div key={theatre.id} className="theatre-card">
              <div className="theatre-details">
                <h4>{theatre.theatreName}</h4>
                <p>{theatre.address}</p>
              </div>

              {theatre.auditoriums.map((auditorium) =>
                auditorium.showDTOS?.length > 0 ? (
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
                ) : null
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="no-shows-msg">
          <p>No shows available for the selected date.</p>
        </div>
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
