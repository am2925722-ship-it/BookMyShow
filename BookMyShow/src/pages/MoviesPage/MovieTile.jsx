import React from "react";
import "./movies.scss";

const MovieTile = ({ movie }) => {
  return (
    <div className="movie-tile">

      <div className="movie-poster-container">
        <img
          src={movie.poster}
          alt={movie.movieName}
          className="movie-poster"
        />

        <div className="movie-rating-bar">
          <span className="star">★</span>
          <span>{movie.Rating}</span>
          <span>{movie.votes} Votes</span>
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