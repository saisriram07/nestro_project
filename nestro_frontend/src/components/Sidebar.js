// src/components/Sidebar.js
import React from 'react';
import { NavLink } from 'react-router-dom';

const Sidebar = () => {
  return (
    <div className="bg-dark text-white h-100 d-flex flex-column" style={{ background: 'var(--dark)' }}>
      {/* Brand logo area */}
      <div className="p-4 text-center border-bottom border-secondary mb-3">
        <h3 className="m-0 fw-bold" style={{ color: 'var(--success)' }}>
          <i className="bi bi-buildings-fill me-2"></i>Nestro
        </h3>
        <small className="text-muted">Smart PG Management</small>
      </div>

      {/* Navigation Links */}
      <ul className="nav nav-pills flex-column mb-auto px-3 gap-2">
        <li className="nav-item">
          <NavLink 
            to="/dashboard" 
            className={({ isActive }) => `nav-link text-white ${isActive ? 'active bg-primary' : ''}`}
            style={({ isActive }) => isActive ? { backgroundColor: 'var(--primary)' } : {}}
          >
            <i className="bi bi-speedometer2 me-3"></i>
            Dashboard
          </NavLink>
        </li>
        <li className="nav-item">
          <NavLink 
            to="/pgs" 
            className={({ isActive }) => `nav-link text-white ${isActive ? 'active bg-primary' : ''}`}
            style={({ isActive }) => isActive ? { backgroundColor: 'var(--primary)' } : {}}
          >
            <i className="bi bi-houses me-3"></i>
            Properties
          </NavLink>
        </li>
        <li className="nav-item">
          <NavLink 
            to="/tenants" 
            className={({ isActive }) => `nav-link text-white ${isActive ? 'active bg-primary' : ''}`}
            style={({ isActive }) => isActive ? { backgroundColor: 'var(--primary)' } : {}}
          >
            <i className="bi bi-people me-3"></i>
            Tenants
          </NavLink>
        </li>
        <li className="nav-item">
          <NavLink 
            to="/reminders" 
            className={({ isActive }) => `nav-link text-white ${isActive ? 'active bg-primary' : ''}`}
            style={({ isActive }) => isActive ? { backgroundColor: 'var(--primary)' } : {}}
          >
            <i className="bi bi-bell me-3"></i>
            Reminders
          </NavLink>
        </li>
      </ul>
      
      <div className="p-3 text-center text-secondary" style={{ fontSize: '0.8rem' }}>
        &copy; 2026 Nestro PG
      </div>
    </div>
  );
};

export default Sidebar;
