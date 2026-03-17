// src/pages/RegisterPage.js
import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    password: '',
    confirm_password: ''
  });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    
    if (formData.password !== formData.confirm_password) {
      setError("Passwords do not match");
      return;
    }

    setLoading(true);
    
    try {
      await register(formData);
      navigate('/dashboard');
    } catch (err) {
      if (err.response && err.response.data) {
        const errorData = err.response.data;
        
        // DRF validation errors
        if (typeof errorData === 'object') {
          const firstKey = Object.keys(errorData)[0];
          const firstError = Array.isArray(errorData[firstKey]) ? errorData[firstKey][0] : errorData[firstKey];
          // capitalize key name
          const keyName = firstKey.charAt(0).toUpperCase() + firstKey.slice(1).replace('_', ' ');
          setError(`${keyName}: ${firstError}`);
        } else {
          setError('Registration failed. Please check your inputs.');
        }
      } else {
        setError('Failed to connect to the server. Please check your connection.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-bg d-flex align-items-center justify-content-center p-4">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-10">
            <div className="card auth-card flex-row fade-in">
              {/* Left Logo Side */}
              <div className="col-5 d-none d-lg-flex auth-logo-area">
                <i className="bi bi-buildings-fill" style={{ fontSize: '5rem', color: 'var(--success)' }}></i>
                <h2 className="mt-4 fw-bold">Nestro</h2>
                <p className="text-center mt-2 text-white-50">Join hundreds of owners managing their PG properties smartly.</p>
              </div>
              
              {/* Right Form Side */}
              <div className="col-12 col-lg-7 p-5">
                <div className="mb-4">
                  <h3 className="fw-bold text-dark">Create an Account</h3>
                  <p className="text-muted">Register as a PG Owner to manage your properties</p>
                </div>

                {error && (
                  <div className="alert alert-danger py-2 border-0 rounded-3 mb-4 d-flex align-items-center" role="alert">
                    <i className="bi bi-exclamation-triangle-fill me-2"></i>
                    {error}
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-semibold text-dark small">Full Name</label>
                      <input 
                        type="text" 
                        className="form-control" 
                        name="name"
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        autoFocus
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-semibold text-dark small">Phone Number</label>
                      <input 
                        type="tel" 
                        className="form-control" 
                        name="phone"
                        placeholder="9876543210"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold text-dark small">Email Address</label>
                    <input 
                      type="email" 
                      className="form-control" 
                      name="email"
                      placeholder="name@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  
                  <div className="row">
                    <div className="col-md-6 mb-4">
                      <label className="form-label fw-semibold text-dark small">Password</label>
                      <input 
                        type="password" 
                        className="form-control" 
                        name="password"
                        placeholder="••••••••"
                        value={formData.password}
                        onChange={handleChange}
                        required
                        minLength={6}
                      />
                    </div>
                    <div className="col-md-6 mb-4">
                      <label className="form-label fw-semibold text-dark small">Confirm Password</label>
                      <input 
                        type="password" 
                        className="form-control" 
                        name="confirm_password"
                        placeholder="••••••••"
                        value={formData.confirm_password}
                        onChange={handleChange}
                        required
                        minLength={6}
                      />
                    </div>
                  </div>

                  <button 
                    type="submit" 
                    className="btn btn-primary w-100 py-3 fw-bold rounded-3 mb-4"
                    disabled={loading}
                  >
                    {loading ? (
                      <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                    ) : (
                      'Register Owner Account'
                    )}
                  </button>

                  <p className="text-center text-muted small mb-0">
                    Already have an account? <Link to="/login" className="fw-bold text-decoration-none" style={{ color: 'var(--success)' }}>Sign in instead</Link>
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

export default RegisterPage;
