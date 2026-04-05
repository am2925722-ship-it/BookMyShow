import React from 'react';
import './Shimmer.scss';

const TheatresShimmer = () => (
  <div className="theatre-page">
    {/* Date bar */}
    <div className="dates-container">
      {Array.from({ length: 7 }).map((_, i) => (
        <div
          key={i}
          className="shimmer-box"
          style={{ width: 56, height: 62, borderRadius: 8 }}
        />
      ))}
    </div>

    {/* Movie header */}
    <div className="theatre-container">
      <div
        className="shimmer-box"
        style={{ height: 26, width: 280, marginBottom: 10, borderRadius: 6 }}
      />
      <div
        className="shimmer-box"
        style={{ height: 16, width: 180, borderRadius: 6 }}
      />
    </div>

    {/* Theatre cards */}
    <div className="theatres-info">
      {Array.from({ length: 3 }).map((_, i) => (
        <div
          key={i}
          className="theatre-card"
          style={{ flexDirection: 'column' }}
        >
          <div
            className="shimmer-box"
            style={{
              height: 20,
              width: '40%',
              marginBottom: 8,
              borderRadius: 5,
            }}
          />
          <div
            className="shimmer-box"
            style={{
              height: 14,
              width: '60%',
              marginBottom: 16,
              borderRadius: 4,
            }}
          />
          <div style={{ display: 'flex', gap: 10 }}>
            {Array.from({ length: 4 }).map((_, j) => (
              <div
                key={j}
                className="shimmer-box"
                style={{ height: 60, width: 80, borderRadius: 8 }}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default TheatresShimmer;
