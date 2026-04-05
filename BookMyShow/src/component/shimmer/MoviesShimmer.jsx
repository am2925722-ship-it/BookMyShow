import React from 'react';
import './Shimmer.scss';

const MovieTileShimmer = () => (
  <div style={{ cursor: 'default' }}>
    <div style={{ borderRadius: 8, overflow: 'hidden' }}>
      <div
        className="shimmer-box"
        style={{ width: '100%', height: 300, borderRadius: 8 }}
      />
    </div>
    <div style={{ padding: '8px 0' }}>
      <div
        className="shimmer-box"
        style={{ height: 18, width: '75%', marginBottom: 8, borderRadius: 4 }}
      />
      <div
        className="shimmer-box"
        style={{ height: 14, width: '50%', borderRadius: 4 }}
      />
    </div>
  </div>
);

const MoviesShimmer = () => (
  <div
    style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(5, 1fr)',
      gap: 20,
      padding: '30px 20px',
      backgroundColor: '#f5f5f5',
      minHeight: '100vh',
    }}
  >
    {Array.from({ length: 10 }).map((_, i) => (
      <MovieTileShimmer key={i} />
    ))}
  </div>
);

export default MoviesShimmer;
