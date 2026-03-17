// src/components/TenantModal.js
import React, { useState } from 'react';
import { tenantService } from '../services/tenantService';

const TenantModal = ({ bed, onClose, onSuccess }) => {
  const [formData, setFormData] = useState({
    tenant_name: '',
    phone: '',
    email: '',
    aadhar_number: '',
    city: '',
    rent_amount: '',
    deposit: '',
    rent_type: 'Monthly',
    join_date: new Date().toISOString().split('T')[0],
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);
    
    try {
      await tenantService.createTenant({
        ...formData,
        bed: bed.id
      });
      onSuccess();
    } catch (err) {
      if (err.response && err.response.data) {
        setError(JSON.stringify(err.response.data));
      } else {
        setError('Failed to assign tenant. Please try again.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <div className="modal-backdrop fade show"></div>
      <div className="modal fade show d-block" tabIndex="-1">
        <div className="modal-dialog modal-dialog-centered modal-lg">
          <div className="modal-content border-0 shadow-lg">
            <div className="modal-header bg-light border-bottom-0 pb-3">
              <div>
                <h5 className="modal-title fw-bold text-dark mb-1">Assign Tenant to Bed {bed.bed_number}</h5>
                <p className="text-muted small mb-0">Fill in the tenant details to mark this bed as occupied.</p>
              </div>
              <button type="button" className="btn-close mb-auto" onClick={onClose}></button>
            </div>
            
            <div className="modal-body p-4">
              {error && (
                <div className="alert alert-danger py-2 mb-4 d-flex align-items-center small">
                  <i className="bi bi-exclamation-triangle-fill me-2"></i> {error}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <h6 className="fw-bold text-primary mb-3 pb-2 border-bottom">Personal Information</h6>
                <div className="row g-3 mb-4">
                  <div className="col-md-6">
                    <label className="form-label text-muted small fw-semibold">Full Name *</label>
                    <input 
                      type="text" 
                      className="form-control bg-light" 
                      value={formData.tenant_name}
                      onChange={(e) => setFormData({...formData, tenant_name: e.target.value})}
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label text-muted small fw-semibold">Phone Number *</label>
                    <input 
                      type="tel" 
                      className="form-control bg-light" 
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label text-muted small fw-semibold">Email (Optional)</label>
                    <input 
                      type="email" 
                      className="form-control bg-light" 
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label text-muted small fw-semibold">Government ID (Aadhar) *</label>
                    <input 
                      type="text" 
                      className="form-control bg-light" 
                      value={formData.aadhar_number}
                      onChange={(e) => setFormData({...formData, aadhar_number: e.target.value})}
                      required
                    />
                  </div>
                  <div className="col-md-12">
                    <label className="form-label text-muted small fw-semibold">Hometown / City *</label>
                    <input 
                      type="text" 
                      className="form-control bg-light" 
                      value={formData.city}
                      onChange={(e) => setFormData({...formData, city: e.target.value})}
                      required
                    />
                  </div>
                </div>

                <h6 className="fw-bold text-primary mb-3 pb-2 border-bottom">Agreement Details</h6>
                <div className="row g-3 mb-4">
                  <div className="col-md-6">
                    <label className="form-label text-muted small fw-semibold">Join Date *</label>
                    <input 
                      type="date" 
                      className="form-control bg-light" 
                      value={formData.join_date}
                      onChange={(e) => setFormData({...formData, join_date: e.target.value})}
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label text-muted small fw-semibold">Rent Cycle *</label>
                    <select 
                      className="form-select bg-light"
                      value={formData.rent_type}
                      onChange={(e) => setFormData({...formData, rent_type: e.target.value})}
                    >
                      <option value="Daily">Daily</option>
                      <option value="Monthly">Monthly</option>
                      <option value="Yearly">Yearly</option>
                    </select>
                  </div>
                  <div className="col-md-6">
                    <label className="form-label text-muted small fw-semibold">Rent Amount (₹) *</label>
                    <input 
                      type="number" 
                      className="form-control bg-light" 
                      min="0"
                      value={formData.rent_amount}
                      onChange={(e) => setFormData({...formData, rent_amount: e.target.value})}
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label text-muted small fw-semibold">Security Deposit (₹) *</label>
                    <input 
                      type="number" 
                      className="form-control bg-light" 
                      min="0"
                      value={formData.deposit}
                      onChange={(e) => setFormData({...formData, deposit: e.target.value})}
                      required
                    />
                  </div>
                </div>

                <div className="d-flex justify-content-end gap-2 pt-3 border-top">
                  <button type="button" className="btn btn-light rounded-pill px-4" onClick={onClose} disabled={isSubmitting}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary rounded-pill px-4 shadow-sm" disabled={isSubmitting}>
                    {isSubmitting ? (
                      <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                    ) : (
                      <i className="bi bi-person-plus-fill me-2"></i>
                    )}
                    {isSubmitting ? 'Saving...' : 'Assign Tenant'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default TenantModal;
