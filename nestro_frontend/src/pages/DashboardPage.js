// src/pages/DashboardPage.js
import React, { useState, useEffect, useContext } from 'react';
import { dashboardService } from '../services/dashboardService';
import { AuthContext } from '../context/AuthContext';
import StatsCard from '../components/StatsCard';

const DashboardPage = () => {
  const { user } = useContext(AuthContext);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      const data = await dashboardService.getDashboardStats();
      setStats(data);
      setLoading(false);
    } catch (err) {
      console.error('Dashboard Error:', err.response?.data || err);
      const detail = err.response?.data?.detail || err.response?.data?.error || err.message || 'Unknown error';
      setError(`Failed to load dashboard data: ${detail}. Please try again.`);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center h-100">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="alert alert-danger" role="alert">
        <i className="bi bi-exclamation-triangle-fill me-2"></i>
        {error}
      </div>
    );
  }

  // Calculate occupancy rate
  const occupancyRate = stats.total_beds > 0 
    ? Math.round((stats.occupied_beds / stats.total_beds) * 100) 
    : 0;

  return (
    <div className="fade-in">
      {/* Welcome Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h3 className="fw-bold text-dark mb-1">Dashboard Overview</h3>
          <p className="text-muted mb-0">Welcome back, {user?.name}. Here's what's happening with your properties today.</p>
        </div>
        <button className="btn btn-primary rounded-pill px-4 shadow-sm" onClick={fetchDashboardStats}>
          <i className="bi bi-arrow-clockwise me-2"></i>Refresh
        </button>
      </div>

      {/* Main Stats Row */}
      <div className="row g-4 mb-4">
        <div className="col-12 col-md-3">
          <StatsCard 
            title="Total Revenue" 
            value={`₹${stats.total_revenue || '0'}`}
            icon="bi-cash-coin" 
            colorClass="icon-green"
            subtitle={`₹${stats.monthly_revenue || '0'} this month`}
          />
        </div>
        <div className="col-12 col-md-3">
          <StatsCard 
            title="Total Expenses" 
            value={`₹${stats.total_expenses || '0'}`}
            icon="bi-receipt" 
            colorClass="icon-yellow"
            subtitle="Operational costs"
          />
        </div>
        <div className="col-12 col-md-3">
          <StatsCard 
            title="Net Profit" 
            value={`₹${stats.net_profit || '0'}`}
            icon="bi-graph-up-arrow" 
            colorClass={parseFloat(stats.net_profit) >= 0 ? "icon-green" : "icon-red"}
            subtitle="Final earnings"
          />
        </div>
        <div className="col-12 col-md-3">
          <StatsCard 
            title="Occupancy" 
            value={`${occupancyRate}%`}
            icon="bi-house-check" 
            colorClass={occupancyRate > 80 ? "icon-green" : "icon-blue"}
            subtitle={`${stats.occupied_beds} / ${stats.total_beds} beds`}
          />
        </div>
      </div>

      {/* Infrastructure & Status Row */}
      <div className="row g-4">
        {/* Infrastructure Summary */}
        <div className="col-12">
          <div className="card dashboard-card h-100">
            <div className="card-header bg-white border-bottom-0 pt-4 pb-0 px-4">
              <h5 className="fw-bold text-dark mb-0">Infrastructure Summary</h5>
            </div>
            <div className="card-body p-4">
              <div className="row text-center g-4">
                <div className="col-3">
                  <div className="p-3 bg-light rounded-3">
                    <i className="bi bi-people fs-3 text-primary mb-2"></i>
                    <h3 className="fw-bold mb-0">{stats.active_tenants}</h3>
                    <small className="text-muted fw-semibold text-uppercase">Tenants</small>
                  </div>
                </div>
                <div className="col-3">
                  <div className="p-3 bg-light rounded-3">
                    <i className="bi bi-building fs-3 text-success mb-2"></i>
                    <h3 className="fw-bold mb-0">{stats.total_pgs}</h3>
                    <small className="text-muted fw-semibold text-uppercase">PGs</small>
                  </div>
                </div>
                <div className="col-3">
                  <div className="p-3 bg-light rounded-3">
                    <i className="bi bi-buildings fs-3 text-secondary mb-2"></i>
                    <h3 className="fw-bold mb-0">{stats.total_buildings}</h3>
                    <small className="text-muted fw-semibold text-uppercase">Buildings</small>
                  </div>
                </div>
                <div className="col-3">
                  <div className="p-3 bg-light rounded-3">
                    <i className="bi bi-door-open fs-3 text-info mb-2"></i>
                    <h3 className="fw-bold mb-0">{stats.total_rooms}</h3>
                    <small className="text-muted fw-semibold text-uppercase">Rooms</small>
                  </div>
                </div>
              </div>

              {/* Occupied vs Available Progress Bar */}
              <div className="mt-5">
                <div className="d-flex justify-content-between mb-2">
                  <span className="fw-semibold text-dark">Bed Availability</span>
                  <span className="text-muted">{stats.available_beds} beds available</span>
                </div>
                <div className="progress" style={{ height: '15px', borderRadius: '10px' }}>
                  <div 
                    className="progress-bar bg-danger" 
                    role="progressbar" 
                    style={{ width: `${occupancyRate}%` }} 
                    aria-valuenow={occupancyRate} 
                    aria-valuemin="0" 
                    aria-valuemax="100"
                  ></div>
                  <div 
                    className="progress-bar bg-success" 
                    role="progressbar" 
                    style={{ width: `${100 - occupancyRate}%` }} 
                    aria-valuenow={100 - occupancyRate} 
                    aria-valuemin="0" 
                    aria-valuemax="100"
                  ></div>
                </div>
                <div className="d-flex mt-2 small">
                  <div className="me-4"><span className="d-inline-block bg-danger rounded-circle me-1" style={{ width: '8px', height: '8px' }}></span> Occupied ({stats.occupied_beds})</div>
                  <div><span className="d-inline-block bg-success rounded-circle me-1" style={{ width: '8px', height: '8px' }}></span> Available ({stats.available_beds})</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
