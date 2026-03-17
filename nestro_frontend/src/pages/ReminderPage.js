// src/pages/ReminderPage.js
import React, { useState, useEffect } from 'react';
import { tenantService } from '../services/tenantService';

const ReminderPage = () => {
  const [tenants, setTenants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  useEffect(() => {
    fetchTenants();
  }, [filter, selectedDate]);

  const fetchTenants = async () => {
    setLoading(true);
    try {
      const data = await tenantService.getAllTenants({ is_active: true });
      
      // Filter by selected date
      let filteredData = data.filter(t => t.next_due_date === selectedDate);
      
      if (filter === 'Due Soon') {
        filteredData = filteredData.filter(t => t.payment_status === 'Pending');
      }

      // Sort by names for consistent display
      filteredData.sort((a, b) => a.tenant_name.localeCompare(b.tenant_name));
      
      setTenants(filteredData);
    } catch (error) {
      console.error('Error fetching tenants for reminders:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSendReminder = (tenant) => {
    if (!tenant.phone) {
      alert("No phone number available for this tenant.");
      return;
    }
    const amount = tenant.rent_amount;
    const date = new Date(tenant.next_due_date).toLocaleDateString('en-GB');
    const message = `Hello ${tenant.tenant_name}, this is a gentle reminder that your rent of ₹${amount} is due on ${date}. Thank you.`;
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/91${tenant.phone}?text=${encodedMessage}`, '_blank');
  };

  const handleStatusChange = async (tenant, newStatus) => {
    if (newStatus === tenant.payment_status) return;
    
    try {
      if (newStatus === 'Paid') {
        const today = new Date().toISOString().split('T')[0];
        await tenantService.patchTenant(tenant.id, { last_payment_date: today });
        window.dispatchEvent(new CustomEvent('show-toast', { detail: { message: 'Rent marked as Paid!' } }));
      } else {
        await tenantService.patchTenant(tenant.id, { last_payment_date: null });
        window.dispatchEvent(new CustomEvent('show-toast', { detail: { message: 'Rent marked as Pending' } }));
      }
      fetchTenants();
    } catch (error) {
      console.error("Failed to update status", error);
      alert("Failed to update status. Please try again.");
    }
  };


  return (
    <div className="fade-in">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h3 className="fw-bold text-dark mb-1">Rent Reminders</h3>
          <p className="text-muted mb-0">Track upcoming rent collections</p>
        </div>
        
        <div className="d-flex align-items-center gap-3">
          <div className="d-flex align-items-center bg-white border rounded-pill px-3 py-1 shadow-sm">
            <label htmlFor="dateFilter" className="small fw-bold text-muted me-2 mb-0">Filter Date:</label>
            <input 
              id="dateFilter"
              type="date" 
              className="border-0 bg-transparent fw-bold text-primary" 
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              style={{ outline: 'none', cursor: 'pointer' }}
            />
          </div>

          <div className="btn-group shadow-sm">
            <button 
              className={`btn ${filter === 'All' ? 'btn-primary fw-semibold' : 'btn-light text-muted'}`}
              onClick={() => setFilter('All')}
            >
              All Due
            </button>
            <button 
              className={`btn ${filter === 'Due Soon' ? 'btn-warning fw-semibold text-dark' : 'btn-light text-muted'}`}
              onClick={() => setFilter('Due Soon')}
            >
              Pending
            </button>
          </div>
        </div>
      </div>

      <div className="card dashboard-card border-0 shadow-sm mt-4">
        {loading ? (
          <div className="text-center p-5"><div className="spinner-border text-primary"></div></div>
        ) : tenants.length === 0 ? (
          <div className="text-center p-5">
            <i className="bi bi-calendar-x text-muted mb-3" style={{ fontSize: '3rem' }}></i>
            <h5 className="text-dark">No rent reminders for this date</h5>
            <p className="text-muted mb-0">Select another date or adjust filters to see reminders.</p>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table table-custom table-hover align-middle mb-0">
              <thead className="bg-light">
                <tr>
                  <th className="px-4 py-3 border-0 rounded-start">Tenant Details</th>
                  <th className="py-3 border-0">Contact</th>
                  <th className="py-3 border-0">Location</th>
                  <th className="py-3 border-0">Due Date</th>
                  <th className="py-3 border-0">Amount</th>
                  <th className="py-3 border-0">Status</th>
                  <th className="px-4 py-3 border-0 rounded-end text-end">Action</th>
                </tr>
              </thead>
              <tbody className="border-top-0">
                {tenants.map(tenant => (
                  <tr key={tenant.id}>
                    <td className="px-4 py-3">
                      <div className="d-flex align-items-center">
                        <div className="bg-primary-subtle text-primary rounded-circle d-flex align-items-center justify-content-center fw-bold me-3" style={{ width: '40px', height: '40px' }}>
                          {tenant.tenant_name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <h6 className="mb-0 fw-bold">{tenant.tenant_name}</h6>
                        </div>
                      </div>
                    </td>
                    <td className="py-3">
                      <div className="small fw-semibold">{tenant.phone}</div>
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
                      <div className="d-flex align-items-center">
                        <div className="fw-semibold text-dark">
                          {tenant.next_due_date ? new Date(tenant.next_due_date).toLocaleDateString('en-GB') : 'N/A'}
                        </div>
                        {tenant.next_due_date === new Date().toISOString().split('T')[0] && (
                          <span className="badge bg-danger-subtle text-danger border border-danger-subtle ms-2 rounded-pill small">
                            Due Today
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="py-3">
                      <div className="fw-bold text-success">₹{tenant.rent_amount}</div>
                    </td>
                    <td className="py-3">
                      <select 
                        className={`form-select form-select-sm rounded-pill px-3 py-1 fw-bold shadow-sm border-0 ${
                          tenant.payment_status === 'Paid' ? 'bg-success-subtle text-success' : 
                          'bg-warning-subtle text-warning'
                        }`}
                        value={tenant.payment_status}
                        onChange={(e) => handleStatusChange(tenant, e.target.value)}
                        style={{ width: '120px', cursor: 'pointer', appearance: 'none', textAlign: 'center' }}
                      >
                        <option value="Paid" className="bg-white text-dark">Paid</option>
                        <option value="Pending" className="bg-white text-dark">Pending</option>
                      </select>
                    </td>
                    <td className="px-4 py-3 text-end">
                      <button 
                        className="btn btn-sm btn-outline-success rounded-pill px-3 fw-semibold shadow-sm"
                        onClick={() => handleSendReminder(tenant)}
                      >
                        <i className="bi bi-whatsapp me-2"></i>Send Reminder
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReminderPage;
