import React from 'react';
import { useSelector } from 'react-redux';
import MovieTile from './MovieTile';
import MoviesShimmer from '../../component/shimmer/MoviesShimmer';
import './movies.scss';

const Movies = () => {
  const { movies, loading } = useSelector((state) => state.location);

  if (loading) return <MoviesShimmer />;

  return (
    <div className="movies">
      {movies.length > 0 &&
        movies.map((movie) => <MovieTile key={movie.id} movie={movie} />)}
    </div>
  );
};

export default Movies;
