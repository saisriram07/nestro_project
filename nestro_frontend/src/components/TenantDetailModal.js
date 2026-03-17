import React from 'react';

const TenantDetailModal = ({ tenant, onClose }) => {
  if (!tenant) return null;

  return (
    <div className="modal show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
      <div className="modal-dialog modal-lg modal-dialog-centered">
        <div className="modal-content border-0 shadow-lg" style={{ borderRadius: '20px' }}>
          <div className="modal-header border-bottom-0 pt-4 px-4">
            <h5 className="modal-title fw-bold text-dark">
              Resident Details: <span className="text-primary">{tenant.tenant_name}</span>
            </h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          <div className="modal-body p-4">
            <div className="row g-4">
              {/* Profile Header */}
              <div className="col-12 text-center mb-3">
                <div className="bg-primary-subtle text-primary rounded-circle mx-auto d-flex align-items-center justify-content-center fw-bold" style={{ width: '80px', height: '80px', fontSize: '2rem' }}>
                  {tenant.tenant_name.charAt(0)}
                </div>
                <div className="mt-2 text-muted small">Tenant ID: #{tenant.id.toString().padStart(4, '0')}</div>
              </div>

              {/* Personal Info */}
              <div className="col-md-6">
                <div className="p-3 bg-light rounded-3 h-100">
                  <h6 className="fw-bold mb-3 border-bottom pb-2">Personal Information</h6>
                  <div className="mb-2"><span className="text-muted small d-block">Phone Number</span><span className="fw-semibold">{tenant.phone}</span></div>
                  <div className="mb-2"><span className="text-muted small d-block">Alternate Contact</span><span className="fw-semibold">{tenant.emergency_contact_phone || 'N/A'}</span></div>
                  <div className="mb-2"><span className="text-muted small d-block">ID Proof Type</span><span className="fw-semibold">{tenant.id_proof_type || 'Not Provided'}</span></div>
                  <div className="mb-2"><span className="text-muted small d-block">Aadhar Number</span><span className="fw-semibold">{tenant.aadhar_number || 'N/A'}</span></div>
                </div>
              </div>

              {/* Residence Info */}
              <div className="col-md-6">
                <div className="p-3 bg-light rounded-3 h-100">
                  <h6 className="fw-bold mb-3 border-bottom pb-2">Residence Status</h6>
                  <div className="mb-2"><span className="text-muted small d-block">Property</span><span className="fw-semibold">{tenant.pg_name || 'N/A'}</span></div>
                  <div className="mb-2"><span className="text-muted small d-block">Room / Bed</span><span className="fw-semibold">Room {tenant.room_number} - Bed {tenant.bed_number}</span></div>
                  <div className="mb-2"><span className="text-muted small d-block">Rent Plan</span><span className="badge bg-primary-subtle text-primary">{tenant.rent_type}</span></div>
                  <div className="mb-2"><span className="text-muted small d-block">Join Date</span><span className="fw-semibold">{new Date(tenant.join_date).toLocaleDateString()}</span></div>
                </div>
              </div>

              {/* Permanent Address */}
              <div className="col-12">
                <div className="p-3 bg-light rounded-3">
                  <h6 className="fw-bold mb-3 border-bottom pb-2">Permanent Address / Remarks</h6>
                  <p className="mb-0 text-dark small" style={{ whiteSpace: 'pre-wrap' }}>
                    {tenant.permanent_address || 'No permanent address recorded for this tenant.'}
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="modal-footer border-top-0 pb-4 px-4">
            <button type="button" className="btn btn-light rounded-pill px-4" onClick={onClose}>Close</button>
            <button 
                type="button" 
                className="btn btn-primary rounded-pill px-4" 
                onClick={() => window.print()}
            >
                <i className="bi bi-printer me-2"></i>Print Registry
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TenantDetailModal;
