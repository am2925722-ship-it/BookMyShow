import React from 'react';
import './Shimmer.scss';

const MovieDetailShimmer = () => (
  <div className="movie-detail">
    {/* Hero shimmer */}
    <div className="hero" style={{ background: '#2a2a3e', minHeight: 340 }}>
      <div className="hero-overlay" />
      <div className="hero-content">
        {/* Poster placeholder */}
        <div className="poster-wrap">
          <div
            className="shimmer-box"
            style={{ width: 220, height: 330, borderRadius: 12 }}
          />
        </div>

        {/* Meta placeholder */}
        <div className="movie-meta" style={{ flex: 1 }}>
          <div
            className="shimmer-box"
            style={{
              height: 36,
              width: '55%',
              marginBottom: 16,
              borderRadius: 6,
            }}
          />
          <div
            className="shimmer-box"
            style={{
              height: 20,
              width: '25%',
              marginBottom: 14,
              borderRadius: 6,
            }}
          />
          <div
            className="shimmer-box"
            style={{
              height: 16,
              width: '45%',
              marginBottom: 12,
              borderRadius: 6,
            }}
          />
          <div
            className="shimmer-box"
            style={{
              height: 16,
              width: '35%',
              marginBottom: 24,
              borderRadius: 6,
            }}
          />
          <div
            className="shimmer-box"
            style={{ height: 44, width: 160, borderRadius: 8 }}
          />
        </div>
      </div>
    </div>

    {/* About shimmer */}
    <div className="about-section">
      <div
        className="shimmer-box"
        style={{ height: 28, width: 200, marginBottom: 16, borderRadius: 6 }}
      />
      {[100, 92, 80].map((w, i) => (
        <div
          key={i}
          className="shimmer-box"
          style={{
            height: 15,
            width: `${w}%`,
            marginBottom: 10,
            borderRadius: 4,
          }}
        />
      ))}
    </div>
  </div>
);

export default MovieDetailShimmer;
