// src/pages/TenantPage.js
import React, { useState, useEffect } from 'react';
import { tenantService } from '../services/tenantService';
import TenantDetailModal from '../components/TenantDetailModal';

const TenantPage = () => {
  const [tenants, setTenants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');
  const [selectedForDetail, setSelectedForDetail] = useState(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [filteredTenants, setFilteredTenants] = useState([]);

  useEffect(() => {
    fetchTenants();
  }, [filter]);

  useEffect(() => {
    if (searchQuery.trim() === '') {
      setFilteredTenants(tenants);
    } else {
      const query = searchQuery.toLowerCase();
      const filtered = tenants.filter(t => 
        t.tenant_name.toLowerCase().includes(query) || 
        t.phone.includes(query)
      );
      setFilteredTenants(filtered);
    }
  }, [searchQuery, tenants]);

  const fetchTenants = async () => {
    setLoading(true);
    try {
      const is_active = filter === 'Active' ? true : filter === 'Past' ? false : undefined;
      const params = is_active !== undefined ? { is_active } : {};
      
      const data = await tenantService.getAllTenants(params);
      setTenants(data);
    } catch (error) {
      console.error('Error fetching tenants:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeactivate = async (id) => {
    if (window.confirm('Are you sure you want to mark this tenant as moved out? This will free up their bed.')) {
      try {
        await tenantService.deactivateTenant(id);
        window.dispatchEvent(new CustomEvent('show-toast', { detail: { message: 'Tenant marked as moved out' } }));
        fetchTenants(); // refresh list
      } catch (error) {
        console.error('Error deactivating tenant', error);
        alert('Failed to process move-out.');
      }
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Do you want to delete this specific data? This action cannot be undone and will make the bed available.')) {
      try {
        await tenantService.deleteTenant(id);
        window.dispatchEvent(new CustomEvent('show-toast', { detail: { message: 'Tenant data deleted', type: 'error' } }));
        fetchTenants(); // refresh list
      } catch (error) {
        console.error('Error deleting tenant', error);
        alert('Failed to delete tenant data.');
      }
    }
  };

  return (
    <div className="fade-in">
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">
        <div>
          <h3 className="fw-bold text-dark mb-1">Tenants</h3>
          <p className="text-muted mb-0">Manage all your PG residents</p>
        </div>
        
        <div className="d-flex flex-grow-1 flex-md-grow-0 gap-3">
          <div className="position-relative flex-grow-1" style={{ minWidth: '250px' }}>
            <i className="bi bi-search position-absolute top-50 start-0 translate-middle-y ms-3 text-muted"></i>
            <input 
              type="text" 
              className="form-control rounded-pill ps-5 shadow-sm border-0" 
              placeholder="Search by name or phone..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="btn-group shadow-sm">
            <button 
              className={`btn ${filter === 'All' ? 'btn-primary fw-semibold' : 'btn-light text-muted'}`}
              onClick={() => setFilter('All')}
            >
              All
            </button>
            <button 
              className={`btn ${filter === 'Past' ? 'btn-primary fw-semibold' : 'btn-light text-muted'}`}
              onClick={() => setFilter('Past')}
            >
              Past
            </button>
          </div>
        </div>
      </div>

      <div className="card dashboard-card border-0 shadow-sm mt-4">
        {loading ? (
          <div className="text-center p-5"><div className="spinner-border text-primary"></div></div>
        ) : filteredTenants.length === 0 ? (
          <div className="text-center p-5">
            <i className="bi bi-people text-muted mb-3" style={{ fontSize: '3rem' }}></i>
            <h5 className="text-dark">No tenants found</h5>
            <p className="text-muted mb-0">No matching tenants found for your search.</p>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table table-custom table-hover align-middle mb-0">
              <thead className="bg-light">
                <tr>
                  <th className="px-4 py-3 border-0 rounded-start">Tenant Details</th>
                  <th className="py-3 border-0">Contact</th>
                  <th className="py-3 border-0">Location</th>
                  <th className="py-3 border-0">Join Date</th>
                  <th className="py-3 border-0">Rent Info</th>
                  <th className="py-3 border-0">Status</th>
                  <th className="px-4 py-3 border-0 rounded-end text-end">Actions</th>
                </tr>
              </thead>
              <tbody className="border-top-0">
                {filteredTenants.map(tenant => (
                  <tr key={tenant.id}>
                    <td className="px-4 py-3">
                      <div className="d-flex align-items-center">
                        <div className="bg-primary-subtle text-primary rounded-circle d-flex align-items-center justify-content-center fw-bold me-3" style={{ width: '40px', height: '40px' }}>
                          {tenant.tenant_name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <h6 className="mb-0 fw-bold">{tenant.tenant_name}</h6>
                          <small className="text-muted">ID: #{tenant.id.toString().padStart(4, '0')}</small>
                        </div>
                      </div>
                    </td>
                    <td className="py-3">
                      <div className="small fw-semibold">{tenant.phone}</div>
                      {tenant.email && <div className="text-muted small">{tenant.email}</div>}
                    </td>
                    <td className="py-3">
                      {tenant.room_number ? (
                        <>
                          <div className="small fw-bold text-dark">{tenant.pg_name}</div>
                          <div className="text-muted small d-flex align-items-center mt-1">
                            <span className="badge rounded-pill bg-light text-dark border me-1 px-2 py-1">F{tenant.floor_number}</span>
                            <span className="badge rounded-pill bg-light text-dark border me-1 px-2 py-1">R{tenant.room_number}</span>
                            <span className="badge rounded-pill bg-light text-dark border px-2 py-1">B{tenant.bed_number}</span>
                          </div>
                        </>
                      ) : (
                        <span className="text-muted fst-italic small">Unassigned</span>
                      )}
                    </td>
                    <td className="py-3">
                      <div className="fw-semibold text-dark">
                        {new Date(tenant.join_date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </div>
                      <small className="text-muted">
                        <i className="bi bi-calendar-check me-1"></i>Joined
                      </small>
                    </td>
                    <td className="py-3">
                      <div className="fw-bold text-success">₹{tenant.rent_amount}</div>
                      <small className="text-muted">{tenant.rent_type}</small>
                    </td>
                    <td className="py-3">
                      {tenant.is_active ? (
                        <span className="badge bg-success-subtle text-success px-3 py-2 rounded-pill fw-semibold">
                          <i className="bi bi-check-circle-fill me-1"></i> Active
                        </span>
                      ) : (
                        <span className="badge bg-secondary-subtle text-secondary px-3 py-2 rounded-pill fw-semibold">
                          Moved Out
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-end">
                      <div className="d-flex justify-content-end align-items-center">
                        <button 
                          className="btn btn-sm btn-light rounded-circle me-2 border shadow-sm" 
                          onClick={() => setSelectedForDetail(tenant)}
                          title="View Full Details"
                          style={{ color: '#0f3460' }}
                        >
                          <i className="bi bi-eye fw-bold"></i>
                        </button>
                        {tenant.is_active && (
                          <button 
                            className="btn btn-sm btn-light rounded-circle me-2 border shadow-sm" 
                            onClick={() => handleDeactivate(tenant.id)}
                            title="Process Move Out"
                            style={{ color: '#ffcc00' }}
                          >
                            <i className="bi bi-box-arrow-right fw-bold"></i>
                          </button>
                        )}
                        <button 
                          className="btn btn-sm btn-light rounded-circle border shadow-sm" 
                          onClick={() => handleDelete(tenant.id)}
                          title="Delete Tenant Data"
                          style={{ color: '#ff3b3b' }}
                        >
                          <i className="bi bi-trash fw-bold"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
      
      {selectedForDetail && (
        <TenantDetailModal 
          tenant={selectedForDetail} 
          onClose={() => setSelectedForDetail(null)} 
        />
      )}
    </div>
  );
};

export default TenantPage;
