import React from "react";
import { useSelector } from "react-redux";
import MovieTile from "./MovieTile";
import "./movies.scss";

const Movies = () => {
  const movies = useSelector((state) => state.location.movies);
 console.log("Movies from Redux:", movies); 
  return (
    <div className="movies">
      {movies.map((movie) => (
        <MovieTile key={movie.id} movie={movie} />
      ))}
    </div>
  );
};

export default Movies;