// src/pages/LoginPage.js
import React, { useState, useContext } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  
  // Where to redirect after login
  const from = location.state?.from?.pathname || '/dashboard';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    
    try {
      await login(email, password);
      navigate(from, { replace: true });
    } catch (err) {
      if (err.response && err.response.data) {
        // DRF returns errors in a list format typically
        const errorData = err.response.data;
        if (errorData.non_field_errors) {
          setError(errorData.non_field_errors[0]);
        } else if (typeof errorData === 'string') {
          setError(errorData);
        } else {
          // Flatten first error found
          const firstKey = Object.keys(errorData)[0];
          setError(`${firstKey}: ${errorData[firstKey][0]}`);
        }
      } else {
        setError('Failed to connect to the server. Please check your connection.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-bg d-flex align-items-center justify-content-center">
      <div className="container p-4">
        <div className="row justify-content-center">
          <div className="col-lg-10">
            <div className="card auth-card flex-row fade-in">
              {/* Left Logo Side */}
              <div className="col-5 d-none d-lg-flex auth-logo-area">
                <i className="bi bi-buildings-fill" style={{ fontSize: '5rem', color: 'var(--success)' }}></i>
                <h2 className="mt-4 fw-bold">Nestro</h2>
                <p className="text-center mt-2 text-white-50">Smart PG & Hostel Management System for Owners</p>
              </div>
              
              {/* Right Form Side */}
              <div className="col-12 col-lg-7 p-5">
                <div className="mb-5">
                  <h3 className="fw-bold text-dark">Welcome back</h3>
                  <p className="text-muted">Enter your credentials to access your dashboard</p>
                </div>

                {error && (
                  <div className="alert alert-danger py-2 border-0 rounded-3 mb-4 d-flex align-items-center" role="alert">
                    <i className="bi bi-exclamation-triangle-fill me-2"></i>
                    {error}
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  <div className="mb-4">
                    <label className="form-label fw-semibold text-dark small">Email Address</label>
                    <div className="input-group">
                      <span className="input-group-text bg-white border-end-0">
                        <i className="bi bi-envelope text-muted"></i>
                      </span>
                      <input 
                        type="email" 
                        className="form-control border-start-0 ps-0" 
                        placeholder="name@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        autoFocus
                      />
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <label className="form-label fw-semibold text-dark small">Password</label>
                    <div className="input-group">
                      <span className="input-group-text bg-white border-end-0">
                        <i className="bi bi-lock text-muted"></i>
                      </span>
                      <input 
                        type="password" 
                        className="form-control border-start-0 ps-0" 
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="d-flex justify-content-between align-items-center mb-5">
                    <div className="form-check">
                      <input className="form-check-input" type="checkbox" id="rememberMe" />
                      <label className="form-check-label text-muted small" htmlFor="rememberMe">
                        Remember me
                      </label>
                    </div>
                    <a href="#" className="text-decoration-none small fw-semibold" style={{ color: 'var(--primary)' }}>Forgot password?</a>
                  </div>

                  <button 
                    type="submit" 
                    className="btn btn-primary w-100 py-3 fw-bold rounded-3 mb-4"
                    disabled={loading}
                  >
                    {loading ? (
                      <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                    ) : (
                      'Sign In to Dashboard'
                    )}
                  </button>

                  <p className="text-center text-muted small mb-0">
                    Don't have an owner account? <Link to="/register" className="fw-bold text-decoration-none" style={{ color: 'var(--success)' }}>Register here</Link>
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
