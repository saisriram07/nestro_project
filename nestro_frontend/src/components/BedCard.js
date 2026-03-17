// src/components/BedCard.js
import React from 'react';
import { pgService } from '../services/pgService';

const BedCard = ({ bed, onClick, roomInfo }) => {
  const isAvailable = bed.status === 'Available';
  
  // Custom colors matching the user's provided image
  const cardBg = isAvailable ? '#0b2611' : '#260b0b';
  const cardBorder = isAvailable ? '1px solid #1a4d25' : '1px solid #4d1a1a';
  const iconColor = isAvailable ? '#00fd30' : '#ff3b3b';
  const dotColor = isAvailable ? '#00fd30' : '#ff3b3b';
  const titleColor = '#ffffff';
  const statusColor = isAvailable ? '#00fd30' : '#ff3b3b';

  // Format title: If roomInfo is available (e.g. "101"), display "Room 101 - {bed_num}"
  const titleText = roomInfo ? `Room ${roomInfo} - ${bed.bed_number}` : `Bed ${bed.bed_number}`;

  return (
    <div 
      className="card h-100 slow-to-fast" 
      onClick={() => onClick(bed)}
      style={{
        backgroundColor: cardBg,
        border: cardBorder,
        borderRadius: '16px',
        cursor: 'pointer',
        transition: 'transform 0.2s, box-shadow 0.2s',
        minHeight: '140px',
        maxWidth: '260px',
        margin: '0 auto'
      }}
      onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-2px)' }}
      onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0)' }}
    >
      <div className="card-body p-4 position-relative d-flex flex-column justify-content-between">
        
        {/* Top section: Icon and Dot */}
        <div className="d-flex justify-content-between align-items-start mb-4 pb-2">
          <div style={{ color: iconColor }}>
            {isAvailable ? (
              // Available Double Bed SVG
              <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20 10V7c0-1.1-.9-2-2-2H6c-1.1 0-2 .9-2 2v3H3v7h2v2h2v-2h10v2h2v-2h2v-7h-1zM6 7h5v3H6V7zm7 0h5v3h-5V7z" />
              </svg>
            ) : (
              // Occupied Single Bed with Head SVG
              <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor">
                <path d="M7 13c1.66 0 3-1.34 3-3S8.66 7 7 7s-3 1.34-3 3 1.34 3 3 3zm12-6h-8v7H3V5H1v15h2v-3h18v3h2v-9c0-2.21-1.79-4-4-4z"/>
              </svg>
            )}
          </div>
          
          <div className="d-flex align-items-center gap-2">
            <button 
              className="btn btn-link p-0 text-danger border-0 opacity-75 hover-opacity-100"
              onClick={(e) => {
                e.stopPropagation();
                if (window.confirm('Are you sure you want to delete this bed?')) {
                  pgService.deleteBed(bed.id).then(() => {
                    if (onClick) onClick(null, 'delete'); // Signal parent to refresh
                  });
                }
              }}
              title="Delete Bed"
              style={{ zIndex: 10 }}
            >
              <i className="bi bi-trash" style={{ fontSize: '1.1rem' }}></i>
            </button>
            
            <div 
              style={{ 
                width: '12px', 
                height: '12px', 
                borderRadius: '50%', 
                backgroundColor: dotColor,
                boxShadow: `0 0 10px ${dotColor}`
              }}
            ></div>
          </div>
        </div>

        {/* Bottom section: Text */}
        <div className="mt-1">
          <h5 className="fw-bold mb-1" style={{ color: titleColor, letterSpacing: '0.5px' }}>
            {titleText}
          </h5>
          <div className="fw-bold" style={{ color: statusColor, letterSpacing: '1px', fontSize: '0.75rem', textTransform: 'uppercase' }}>
            {isAvailable ? 'AVAILABLE' : 'OCCUPIED'}
          </div>

          {!isAvailable && (
            <div className="mt-2 pt-2 border-top border-secondary border-opacity-25">
              <div className="text-white small fw-bold text-truncate" title={bed.tenant_name}>
                <i className="bi bi-person-fill me-1 text-muted"></i>{bed.tenant_name || 'N/A'}
              </div>
              <div className="text-white-50 small mt-1">
                <i className="bi bi-telephone-fill me-1" style={{ fontSize: '0.7rem' }}></i>{bed.tenant_phone || 'N/A'}
              </div>
            </div>
          )}
        </div>
        
      </div>
    </div>
  );
};

export default BedCard;
