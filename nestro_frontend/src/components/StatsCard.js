// src/components/StatsCard.js
import React from 'react';

const StatsCard = ({ title, value, icon, colorClass, subtitle }) => {
  return (
    <div className="dashboard-card h-100 p-4">
      <div className="d-flex justify-content-between align-items-start mb-3">
        <div>
          <h6 className="text-muted fw-semibold mb-1">{title}</h6>
          <h3 className="fw-bold mb-0 text-dark">{value}</h3>
        </div>
        <div className={`stat-icon-wrapper ${colorClass}`}>
          <i className={`bi ${icon}`}></i>
        </div>
      </div>
      {subtitle && (
        <div className="mt-3 text-muted small fw-medium">
          {subtitle}
        </div>
      )}
    </div>
  );
};

export default StatsCard;
