// src/pages/FloorPage.js
import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { pgService } from '../services/pgService';

const FloorPage = () => {
  const { buildingId } = useParams();
  const navigate = useNavigate();
  
  const [building, setBuilding] = useState(null);
  const [floors, setFloors] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ floor_number: 0 });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchData();
  }, [buildingId]);

  const fetchData = async () => {
    try {
      const buildingData = await pgService.getBuildingDetails(buildingId);
      setBuilding(buildingData);
      
      const floorsData = await pgService.getFloors(buildingId);
      setFloors(floorsData);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await pgService.createFloor({
        ...formData,
        building: buildingId
      });
      setFormData({ floor_number: formData.floor_number + 1 });
      setShowModal(false);
      
      const floorsData = await pgService.getFloors(buildingId);
      setFloors(floorsData);
    } catch (error) {
      console.error('Error creating floor:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) return (
    <div className="d-flex justify-content-center p-5"><div className="spinner-border text-primary"></div></div>
  );

  return (
    <div className="fade-in">
      <div className="d-flex align-items-center mb-4">
        <button className="btn btn-light me-3 rounded-circle" style={{ width: '40px', height: '40px' }} onClick={() => navigate(-1)}>
          <i className="bi bi-arrow-left"></i>
        </button>
        <div>
          <h3 className="fw-bold text-dark mb-1">{building?.building_name} - Floors</h3>
          <p className="text-muted mb-0">Manage floors for this building</p>
        </div>
        <button className="btn btn-primary ms-auto shadow-sm" onClick={() => setShowModal(true)}>
          <i className="bi bi-plus-lg me-2"></i>Add Floor
        </button>
      </div>

      {floors.length === 0 ? (
        <div className="text-center p-5 bg-white rounded-3 shadow-sm border border-light">
          <i className="bi bi-layers text-muted mb-3" style={{ fontSize: '3rem' }}></i>
          <h5>No floors found</h5>
          <button className="btn btn-outline-primary mt-2" onClick={() => setShowModal(true)}>Add your first floor</button>
        </div>
      ) : (
        <div className="row g-4">
          {floors.map((floor) => (
            <div key={floor.id} className="col-12 col-md-4 col-lg-3">
              <div className="card dashboard-card h-100 p-2 text-center">
                <div className="card-body">
                  <div className="mx-auto bg-light rounded-circle d-flex align-items-center justify-content-center mb-3" style={{ width: '60px', height: '60px' }}>
                    <span className="fs-3 fw-bold text-primary">{floor.floor_number}</span>
                  </div>
                  <h6 className="fw-bold mb-3">{floor.floor_number === 0 ? 'Ground' : `Floor ${floor.floor_number}`}</h6>
                  
                  <div className="d-flex justify-content-center mb-4">
                    <span className="badge bg-secondary-subtle text-secondary me-2 px-3 py-2 rounded-pill">
                      {floor.total_rooms} Rooms
                    </span>
                  </div>
                  
                  <Link to={`/floors/${floor.id}/rooms`} className="btn btn-sm btn-outline-primary w-100 rounded-pill">
                    View Rooms
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add Modal */}
      {showModal && (
        <>
          <div className="modal-backdrop fade show"></div>
          <div className="modal fade show d-block" tabIndex="-1">
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content border-0 shadow">
                <div className="modal-header border-bottom-0 pb-0">
                  <h5 className="modal-title fw-bold">Add New Floor</h5>
                  <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
                </div>
                <div className="modal-body p-4">
                  <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                      <label className="form-label text-muted small fw-semibold">Floor Number (0 for Ground)</label>
                      <input 
                        type="number" 
                        className="form-control" 
                        min="0"
                        value={formData.floor_number}
                        onChange={(e) => setFormData({...formData, floor_number: parseInt(e.target.value)})}
                        required
                      />
                    </div>
                    <button type="submit" className="btn btn-primary w-100 py-2" disabled={isSubmitting}>
                      {isSubmitting ? 'Saving...' : 'Save Floor'}
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default FloorPage;
