// src/components/Navbar.js
import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <nav className="navbar navbar-expand-lg bg-white border-bottom px-4" style={{ height: '60px' }}>
      <div className="container-fluid pe-0">
        <div className="d-flex align-items-center">
          <span className="navbar-brand mb-0 h1 fs-5 text-dark fw-bold" style={{ letterSpacing: '0.5px' }}>
            Owner Dashboard
          </span>
        </div>

        <div className="d-flex align-items-center gap-3">
          {/* Notifications Placeholder */}
          <button className="btn btn-light position-relative rounded-circle p-2 icon-blue" style={{ width: '40px', height: '40px' }}>
            <i className="bi bi-bell-fill"></i>
            <span className="position-absolute top-0 start-100 translate-middle p-1 bg-danger border border-light rounded-circle">
              <span className="visually-hidden">New alerts</span>
            </span>
          </button>

          {/* User Profile Area */}
          <div className="dropdown">
            <button 
              className="btn d-flex align-items-center gap-2 border-0 dropdown-toggle" 
              type="button" 
              id="userDropdown"
              data-bs-toggle="dropdown" 
              aria-expanded="false"
              style={{ background: 'transparent' }}
            >
              <div 
                className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center fw-bold shadow-sm" 
                style={{ width: '38px', height: '38px', fontSize: '14px' }}
              >
                {user?.name?.charAt(0).toUpperCase() || 'U'}
              </div>
              <div className="text-start d-none d-md-block">
                <div className="fw-bold text-dark mb-0" style={{ fontSize: '14px' }}>{user?.name || 'Owner'}</div>
                <div className="text-muted" style={{ fontSize: '11px' }}>PG Owner</div>
              </div>
              <i className="bi bi-chevron-down ms-1 text-muted small"></i>
            </button>
            <ul className="dropdown-menu dropdown-menu-end shadow border-0 mt-2 py-2" aria-labelledby="userDropdown">
              <li><div className="dropdown-header px-3 py-2 fw-bold text-dark border-bottom mb-2">{user?.name || 'Owner'}</div></li>
              <li><button className="dropdown-item py-2 px-3 text-danger fw-semibold" onClick={handleLogout}><i className="bi bi-box-arrow-right me-2"></i>Logout</button></li>
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
