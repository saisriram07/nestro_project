// src/pages/BedViewPage.js
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { pgService } from '../services/pgService';
import BedCard from '../components/BedCard';
import TenantModal from '../components/TenantModal';

const BedViewPage = () => {
  const { roomId } = useParams();
  const navigate = useNavigate();
  
  const [beds, setBeds] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [selectedBed, setSelectedBed] = useState(null);
  const [showTenantModal, setShowTenantModal] = useState(false);

  useEffect(() => {
    fetchData();
  }, [roomId]);

  // Handle case where bed has CSS imported locally instead of inline
  // Using custom CSS classes defined in index.css

  const fetchData = async () => {
    try {
      const bedsData = await pgService.getBeds(roomId);
      setBeds(bedsData);
    } catch (error) {
      console.error('Error fetching beds:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleBedClick = (bed, action) => {
    if (action === 'delete') {
      fetchData();
      return;
    }
    
    if (!bed) return; // Guard for null bed
    
    if (bed.status === 'Available') {
      setSelectedBed(bed);
      setShowTenantModal(true);
    } else {
      alert(`Bed ${bed.bed_number} is occupied by ${bed.tenant_name || 'Tenant'}`);
    }
  };

  const handleTenantAdded = () => {
    setShowTenantModal(false);
    setSelectedBed(null);
    fetchData(); // Refresh beds
  };

  if (loading) return (
    <div className="d-flex justify-content-center p-5"><div className="spinner-border text-primary"></div></div>
  );

  const availableCount = beds.filter(b => b.status === 'Available').length;
  const occupiedCount = beds.length - availableCount;

  return (
    <div className="fade-in">
      {/* Toast Notification Container potential spot */}
      
      {/* Header */}
      <div className="d-flex align-items-center mb-4">
        <button className="btn btn-light me-3 rounded-circle shadow-sm" style={{ width: '40px', height: '40px' }} onClick={() => navigate(-1)}>
          <i className="bi bi-arrow-left"></i>
        </button>
        <div>
          <h3 className="fw-bold text-dark mb-1">Room View</h3>
          <p className="text-muted mb-0">Visual bed arrangement and status</p>
        </div>

        <button 
          className="btn btn-primary ms-4 px-4 rounded-pill shadow-sm fw-bold slow-to-fast"
          onClick={async () => {
            if (window.confirm('Do you want to add a new bed to this room?')) {
              try {
                const nextBedNumber = beds.length > 0 
                  ? Math.max(...beds.map(b => {
                      // Extract only digits from bed_number (e.g., "B1" -> 1)
                      const num = parseInt(b.bed_number.toString().replace(/\D/g, ''));
                      return isNaN(num) ? 0 : num;
                    })) + 1 
                  : 1;
                await pgService.createBed({
                  room: roomId,
                  bed_number: nextBedNumber.toString(),
                  status: 'Available'
                });
                window.dispatchEvent(new CustomEvent('show-toast', { detail: { message: 'Bed added successfully!' } }));
                fetchData();
              } catch (error) {
                console.error('Error adding bed:', error);
                alert('Failed to add bed');
              }
            }
          }}
        >
          <i className="bi bi-plus-lg me-2"></i>Add Bed
        </button>
        
        {/* Status Legend */}
        <div className="ms-auto d-flex bg-white rounded-pill shadow-sm px-4 py-2 border">
          <div className="d-flex align-items-center me-4">
            <span className="d-inline-block bg-danger rounded-circle me-2" style={{ width: '10px', height: '10px' }}></span>
            <span className="fw-semibold text-dark small">Occupied ({occupiedCount})</span>
          </div>
          <div className="d-flex align-items-center border-start ps-4">
            <span className="d-inline-block bg-success rounded-circle me-2" style={{ width: '10px', height: '10px' }}></span>
            <span className="fw-semibold text-dark small">Available ({availableCount})</span>
          </div>
        </div>
      </div>

      {/* Bed Grid */}
      <div className="p-5 mt-4" style={{ backgroundColor: '#09120c', borderRadius: '24px' }}>
        <div className="row g-4 justify-content-center">
          {beds.length === 0 ? (
            <div className="text-center py-5">
              <p className="text-secondary">No beds found for this room.</p>
            </div>
          ) : (
            beds.map((bed) => (
              <div key={bed.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
                <BedCard 
                  bed={bed} 
                  onClick={handleBedClick} 
                  roomInfo={bed.room_number || bed.room_name} 
                />
              </div>
            ))
          )}
        </div>
      </div>

      {/* Modals */}
      {showTenantModal && selectedBed && (
        <TenantModal 
          bed={selectedBed} 
          onClose={() => setShowTenantModal(false)}
          onSuccess={handleTenantAdded}
        />
      )}
    </div>
  );
};

export default BedViewPage;
