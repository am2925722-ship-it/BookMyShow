import React from 'react';
import './Shimmer.scss';

const SeatLayoutShimmer = () => (
  <div className="seat-layout">
    {/* Header */}
    <div className="seat-layout__header">
      <div className="seat-layout__header-left">
        <div
          className="shimmer-box"
          style={{ height: 24, width: 220, borderRadius: 6, marginBottom: 8 }}
        />
        <div
          className="shimmer-box"
          style={{ height: 14, width: 320, borderRadius: 4 }}
        />
      </div>
      <div
        className="shimmer-box"
        style={{ height: 20, width: 100, borderRadius: 4 }}
      />
    </div>

    {/* Screen */}
    <div className="seat-layout__screen-wrapper">
      <div
        className="shimmer-box seat-layout__screen-bar"
        style={{ display: 'block' }}
      />
    </div>

    {/* Sections */}
    {['Gold', 'Platinum', 'Silver'].map((type) => (
      <div key={type} className="seat-layout__section">
        <div
          className="shimmer-box seat-layout__section-header"
          style={{ height: 18, borderRadius: 4 }}
        />
        <div className="seat-layout__rows">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="seat-layout__row">
              <div
                className="shimmer-box seat-layout__row-label"
                style={{ borderRadius: 3 }}
              />
              <div className="seat-layout__seats">
                {Array.from({ length: 10 }).map((_, j) => (
                  <div
                    key={j}
                    className="shimmer-box"
                    style={{ width: 32, height: 28, borderRadius: 6 }}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    ))}
  </div>
);

export default SeatLayoutShimmer;
