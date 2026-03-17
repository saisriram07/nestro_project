// src/pages/PGListPage.js
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { pgService } from '../services/pgService';

const PGListPage = () => {
  const [pgs, setPgs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ name: '', address: '', city: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchPGs();
  }, []);

  const fetchPGs = async () => {
    try {
      const data = await pgService.getAllPGs();
      setPgs(data);
    } catch (error) {
      console.error('Error fetching PGs:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await pgService.createPG(formData);
      setFormData({ name: '', address: '', city: '' });
      setShowModal(false);
      fetchPGs();
    } catch (error) {
      console.error('Error creating PG:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id, name) => {
    if (window.confirm(`Are you sure you want to delete the property "${name}"? This action cannot be undone and all data will be lost.`)) {
      try {
        await pgService.deletePG(id);
        fetchPGs();
      } catch (error) {
        console.error('Error deleting PG:', error);
        alert('Failed to delete property.');
      }
    }
  };

  return (
    <div className="fade-in">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h3 className="fw-bold text-dark mb-1">PG Properties</h3>
          <p className="text-muted mb-0">Manage all your hostel and PG locations</p>
        </div>
        <button className="btn btn-primary shadow-sm" onClick={() => setShowModal(true)}>
          <i className="bi bi-plus-lg me-2"></i>Add property
        </button>
      </div>

      {loading ? (
        <div className="text-center p-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : pgs.length === 0 ? (
        <div className="text-center p-5 bg-white rounded-3 shadow-sm border border-light">
          <i className="bi bi-houses text-muted mb-3" style={{ fontSize: '3rem' }}></i>
          <h5>No properties found</h5>
          <p className="text-muted">You haven't added any PG properties yet.</p>
          <button className="btn btn-primary mt-2" onClick={() => setShowModal(true)}>Add your first PG</button>
        </div>
      ) : (
        <div className="row g-4">
          {pgs.map((pg) => (
            <div key={pg.id} className="col-12 col-md-6 col-lg-4">
              <div className="card dashboard-card h-100">
                <div className="card-body p-4">
                  <div className="d-flex justify-content-between mb-3">
                    <div className="d-flex align-items-center">
                      <div className="icon-blue stat-icon-wrapper p-2 rounded me-2" style={{ width: '45px', height: '45px' }}>
                        <i className="bi bi-building fs-5"></i>
                      </div>
                      <span className="badge bg-light text-dark border ms-2">
                        <i className="bi bi-geo-alt me-1"></i>{pg.city}
                      </span>
                    </div>
                    <button 
                      className="btn btn-sm btn-outline-danger border-0" 
                      onClick={() => handleDelete(pg.id, pg.name)}
                      title="Delete Property"
                    >
                      <i className="bi bi-trash"></i>
                    </button>
                  </div>
                  <h5 className="fw-bold mb-1 text-truncate">{pg.name}</h5>
                  <p className="text-muted small mb-4 text-truncate">{pg.address}</p>
                  
                  <div className="d-flex justify-content-between border-top pt-3 mt-auto">
                    <div>
                      <span className="text-muted small d-block">Buildings</span>
                      <strong className="fs-5">{pg.total_buildings}</strong>
                    </div>
                    <div className="text-end">
                      <Link to={`/pgs/${pg.id}/buildings`} className="btn btn-sm btn-outline-primary rounded-pill px-3">
                        Manage <i className="bi bi-arrow-right ms-1"></i>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add PG Modal */}
      {showModal && (
        <>
          <div className="modal-backdrop fade show"></div>
          <div className="modal fade show d-block" tabIndex="-1">
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content border-0 shadow">
                <div className="modal-header border-bottom-0 pb-0">
                  <h5 className="modal-title fw-bold">Add New Property</h5>
                  <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
                </div>
                <div className="modal-body p-4">
                  <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                      <label className="form-label text-muted small fw-semibold">Property Name</label>
                      <input 
                        type="text" 
                        className="form-control" 
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        required
                        placeholder="e.g. Nestro Boys Hostel"
                      />
                    </div>
                    <div className="mb-3">
                      <label className="form-label text-muted small fw-semibold">City</label>
                      <input 
                        type="text" 
                        className="form-control" 
                        value={formData.city}
                        onChange={(e) => setFormData({...formData, city: e.target.value})}
                        required
                        placeholder="e.g. Bangalore"
                      />
                    </div>
                    <div className="mb-4">
                      <label className="form-label text-muted small fw-semibold">Full Address</label>
                      <textarea 
                        className="form-control" 
                        rows="3"
                        value={formData.address}
                        onChange={(e) => setFormData({...formData, address: e.target.value})}
                        required
                        placeholder="Complete property address"
                      ></textarea>
                    </div>
                    <button type="submit" className="btn btn-primary w-100 py-2" disabled={isSubmitting}>
                      {isSubmitting ? 'Saving...' : 'Save Property'}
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

export default PGListPage;
