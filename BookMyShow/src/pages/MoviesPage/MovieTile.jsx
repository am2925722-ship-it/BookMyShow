import React from "react";
import { useNavigate } from "react-router-dom";
import './Movies.scss'

const MovieTile = ({ movie }) => {
  const navigate = useNavigate();

  const formatVotes = (votes) => {
    const num = parseInt(votes);
    return num >= 1000 ? (num / 1000).toFixed(1) + "K" : votes;
  };
  const clickhandler = () => {
    const slug = movie.movieName.toLowerCase().replace(/\s+/g, '-');
    navigate(`/movies/${slug}/${movie.movieID}`); // Navigate to the movie detail page with the movie ID
  };

  return (
    <div className="movie-tile" onClick={clickhandler}>

      <div className="movie-poster-container">
        <img
          src={movie.moviePosterUrl}
          alt={movie.movieName}
          className="movie-poster"
        />

        <button className="wishlist-btn">♡</button>

        <div className="movie-rating-bar">
          <span className="star">★</span>
          <span>{movie.Rating}</span>
          <span className="dot">•</span>
          <span className="votes">{formatVotes(movie.votes)} Votes</span>
        </div>
      </div>

      <div className="movie-info">
        <h3 className="movie-title">{movie.movieName}</h3>
        <p className="movie-genre">{movie.movieGenre}</p>
      </div>

    </div>
  );
};

export default MovieTile;