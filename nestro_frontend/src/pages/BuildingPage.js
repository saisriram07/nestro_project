// src/pages/BuildingPage.js
import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { pgService } from '../services/pgService';

const BuildingPage = () => {
  const { pgId } = useParams();
  const navigate = useNavigate();
  
  const [pg, setPg] = useState(null);
  const [buildings, setBuildings] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ building_name: '', total_floors: 1 });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchData();
  }, [pgId]);

  const fetchData = async () => {
    try {
      const pgData = await pgService.getPGDetails(pgId);
      setPg(pgData);
      
      const buildingsData = await pgService.getBuildings(pgId);
      setBuildings(buildingsData);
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
      await pgService.createBuilding({
        ...formData,
        pg: pgId
      });
      setFormData({ building_name: '', total_floors: 1 });
      setShowModal(false);
      
      // Refresh list
      const buildingsData = await pgService.getBuildings(pgId);
      setBuildings(buildingsData);
    } catch (error) {
      console.error('Error creating building:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id, name) => {
    if (window.confirm(`Are you sure you want to delete ${name}? This will permanently remove all associated floors, rooms, and beds.`)) {
      try {
        await pgService.deleteBuilding(id);
        const buildingsData = await pgService.getBuildings(pgId);
        setBuildings(buildingsData);
      } catch (error) {
        console.error('Error deleting building:', error);
        alert('Failed to delete building.');
      }
    }
  };

  if (loading) return (
    <div className="d-flex justify-content-center p-5"><div className="spinner-border text-primary"></div></div>
  );

  return (
    <div className="fade-in">
      <div className="d-flex align-items-center mb-4">
        <button className="btn btn-light me-3 rounded-circle" style={{ width: '40px', height: '40px' }} onClick={() => navigate('/pgs')}>
          <i className="bi bi-arrow-left"></i>
        </button>
        <div>
          <h3 className="fw-bold text-dark mb-1">{pg?.name} - Buildings</h3>
          <p className="text-muted mb-0">Manage buildings for this property</p>
        </div>
        <button className="btn btn-primary ms-auto shadow-sm" onClick={() => setShowModal(true)}>
          <i className="bi bi-plus-lg me-2"></i>Add Building
        </button>
      </div>

      {buildings.length === 0 ? (
        <div className="text-center p-5 bg-white rounded-3 shadow-sm border border-light">
          <i className="bi bi-buildings text-muted mb-3" style={{ fontSize: '3rem' }}></i>
          <h5>No buildings found</h5>
          <button className="btn btn-outline-primary mt-2" onClick={() => setShowModal(true)}>Add your first building</button>
        </div>
      ) : (
        <div className="row g-4">
          {buildings.map((building) => (
            <div key={building.id} className="col-12 col-md-6 col-lg-4">
              <div className="card dashboard-card h-100">
                <div className="card-body p-4">
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <div className="d-flex align-items-center">
                      <div className="icon-blue stat-icon-wrapper p-2 rounded me-3" style={{ width: '40px', height: '40px' }}>
                        <i className="bi bi-building fs-6"></i>
                      </div>
                      <h5 className="fw-bold mb-0 text-truncate" style={{ maxWidth: '150px' }}>{building.building_name}</h5>
                    </div>
                    <button 
                      className="btn btn-sm btn-outline-danger border-0" 
                      onClick={() => handleDelete(building.id, building.building_name)}
                      title="Delete Building"
                    >
                      <i className="bi bi-trash"></i>
                    </button>
                  </div>
                  
                  <div className="row text-center mt-4 border-top pt-3">
                    <div className="col-4 border-end">
                      <small className="text-muted d-block uppercase" style={{ fontSize: '0.7rem' }}>Floors</small>
                      <strong className="fs-5">{building.total_floors}</strong>
                    </div>
                    <div className="col-4 border-end">
                      <small className="text-muted d-block uppercase" style={{ fontSize: '0.7rem' }}>Rooms</small>
                      <strong className="fs-5">{building.total_rooms}</strong>
                    </div>
                    <div className="col-4">
                      <small className="text-muted d-block uppercase" style={{ fontSize: '0.7rem' }}>Beds</small>
                      <strong className="fs-5">{building.total_beds}</strong>
                    </div>
                  </div>
                  
                  <div className="mt-4 pt-2">
                    <Link to={`/buildings/${building.id}/floors`} className="btn btn-light border w-100 fw-medium">
                      Manage Floors <i className="bi bi-arrow-right ms-1"></i>
                    </Link>
                  </div>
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
                  <h5 className="modal-title fw-bold">Add Building</h5>
                  <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
                </div>
                <div className="modal-body p-4">
                  <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                      <label className="form-label text-muted small fw-semibold">Building Name / Block Name</label>
                      <input 
                        type="text" 
                        className="form-control" 
                        value={formData.building_name}
                        onChange={(e) => setFormData({...formData, building_name: e.target.value})}
                        required
                        placeholder="e.g. Block A"
                      />
                    </div>
                    <div className="mb-4">
                      <label className="form-label text-muted small fw-semibold">Total Floors</label>
                      <input 
                        type="number" 
                        className="form-control" 
                        min="1"
                        value={formData.total_floors}
                        onChange={(e) => setFormData({...formData, total_floors: e.target.value})}
                        required
                      />
                    </div>
                    <button type="submit" className="btn btn-primary w-100 py-2" disabled={isSubmitting}>
                      {isSubmitting ? 'Saving...' : 'Save Building'}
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

export default BuildingPage;
