import { useDispatch, useSelector } from "react-redux";
import { useParams, useNavigate } from "react-router-dom";
import { fetchMovieDetailsRequest } from "./redux/Movie.actions";
import { fetchTheatresRequest } from "../TheatresPage/redux/Theatres.actions";
import { useEffect, useState } from "react";
import "./Movies.scss";

/* ================== BOOK NOW POPUP ================== */
const BookNow = ({ movie, onClose }) => {
  const [selectedFeature, setSelectedFeature] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const featureHandler = (feature) => () => {
    setSelectedFeature(feature);
    const now = new Date();
    const year = now.getFullYear();      // e.g. 2026
    const month = now.getMonth() + 1;    // 0-based, so +1 → 1–12
    const date = now.getDate();  
    const dateString = `${year}${month.toString().padStart(2, '0')}${date.toString().padStart(2, '0')}`;
    dispatch(fetchTheatresRequest({
  movieId: movie.id,
  dateString,
  feature
}));
    navigate(`/theatres/${movie.id}`);  // Navigate to theatres page with movie ID
  };
  
  return (
    <div className="popup-overlay" onClick={onClose}>
      <div className="popup-content" onClick={e => e.stopPropagation()}>

        <div className="popup-header">
          <p className="movie-title-text">{movie.movieName}</p>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        <div className="popup-body">
          <h3>Select language and format</h3>
          <p className="language">{movie.language}</p>

          <div className="feature-list">
            {movie.features?.map((feature) => (
              <span
                key={feature}
                className={`feature-btn ${selectedFeature === feature ? "active" : ""}`}
                onClick={featureHandler(feature)}
              >
                {feature}
              </span>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

/* ================== MAIN COMPONENT ================== */
const MovieDetail = () => {
  const dispatch = useDispatch();
  const { id } = useParams();

  const { movieDetails, loading } = useSelector(
    (state) => state.movieDetail
  );

  const [bookNowPopup, setBookNowPopup] = useState(false);

  const movie = movieDetails;

  useEffect(() => {
    dispatch(fetchMovieDetailsRequest(id));
  }, [id, dispatch]);

  const formatDuration = (minutes) => {
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    return `${h}h ${m}m`;
  };

  /* ================== LOADING ================== */
  if (loading) {
    return (
      <div className="shimmer-wrapper">
        <div className="shimmer hero-shimmer" />
        <div className="shimmer title-shimmer" />
        <div className="shimmer text-shimmer" />
      </div>
    );
  }

  if (!movie) return null;

  return (
    <>
      <div className="movie-detail">
        {/* ===== HERO SECTION ===== */}
        <div
          className="hero"
          style={{ backgroundImage: `url(${movie.moviePosterUrl})` }}
        >
          <div className="hero-overlay" />

          <div className="hero-content">
            {/* LEFT */}
            <div className="poster-wrap">
              <img src={movie.moviePosterUrl} alt={movie.movieName} />
              <p className="in-cinemas">In cinemas</p>
            </div>

            {/* RIGHT */}
            <div className="movie-meta">
              <h1 className="movie-name">{movie.movieName}</h1>

              <div className="rating-box">
                <span className="star">★</span>
                <span className="rating">{movie.rating}</span>
                <span className="votes">
                  ({parseInt(movie.votes).toLocaleString()}+ Votes)
                </span>
                <button className="rate-btn">Rate now</button>
              </div>

              <div className="info-row">
                <span>{formatDuration(movie.durationInMinutes)}</span>
                <span className="dot">•</span>
                <span>{movie.genre}</span>
                <span className="dot">•</span>
                <span>
                  {new Date(movie.releaseDate).toDateString()}
                </span>
              </div>

              {movie.features?.length > 0 && (
                <div className="tags-row">
                  <span className="tag">
                    {movie.features.join(", ")}
                  </span>
                </div>
              )}

              <button
                className="book-btn"
                onClick={() => setBookNowPopup(true)}
              >
                Book tickets
              </button>
            </div>
          </div>
        </div>

        {/* ===== ABOUT ===== */}
        <div className="about-section">
          <h2>About the movie</h2>
          <p>{movie.about}</p>
        </div>
      </div>

      {/* ===== POPUP ===== */}
      {bookNowPopup && (
        <BookNow
          movie={movie}
          onClose={() => setBookNowPopup(false)}
        />
      )}
    </>
  );
};

export default MovieDetail;