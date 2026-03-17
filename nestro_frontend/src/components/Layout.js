// src/components/Layout.js
import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Sidebar from './Sidebar';

const Layout = () => {
  const [toast, setToast] = React.useState({ show: false, message: '', type: 'success' });

  React.useEffect(() => {
    const handleToast = (e) => {
      setToast({ show: true, message: e.detail.message, type: e.detail.type || 'success' });
      setTimeout(() => setToast({ show: false, message: '', type: 'success' }), 3000);
    };
    window.addEventListener('show-toast', handleToast);
    return () => window.removeEventListener('show-toast', handleToast);
  }, []);

  return (
    <div className="d-flex" style={{ minHeight: '100vh', backgroundColor: 'var(--light-bg)' }}>
      {/* Toast Notification */}
      {toast.show && (
        <div className={`position-fixed top-0 start-50 translate-middle-x mt-3 p-3 rounded-pill shadow-lg fade-in-down fw-bold text-white z-3 ${toast.type === 'success' ? 'bg-success' : 'bg-danger'}`} style={{ minWidth: '200px', textAlign: 'center' }}>
          <i className={`bi ${toast.type === 'success' ? 'bi-check-circle-fill' : 'bi-exclamation-triangle-fill'} me-2`}></i>
          {toast.message}
        </div>
      )}

      {/* Sidebar with fixed width */}
      <div style={{ width: 'var(--sidebar-width)', flexShrink: 0 }}>
        <Sidebar />
      </div>

      {/* Main content area taking remaining width */}
      <div className="d-flex flex-column w-100" style={{ overflowX: 'hidden' }}>
        <Navbar />
        <main className="p-4 flex-grow-1" style={{ overflowY: 'auto', height: 'calc(100vh - 60px)' }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
