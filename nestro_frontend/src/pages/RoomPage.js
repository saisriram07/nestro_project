// src/pages/RoomPage.js
import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { pgService } from '../services/pgService';

const RoomPage = () => {
  const { floorId } = useParams();
  const navigate = useNavigate();
  
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ 
    room_number: '', 
    room_type: 'Double', 
    ac_type: 'Non AC' 
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchData();
  }, [floorId]);

  const fetchData = async () => {
    try {
      const roomsData = await pgService.getRooms(floorId);
      setRooms(roomsData);
    } catch (error) {
      console.error('Error fetching rooms:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await pgService.createRoom({
        ...formData,
        floor: floorId
      });
      setFormData({ room_number: '', room_type: 'Double', ac_type: 'Non AC' });
      setShowModal(false);
      
      const roomsData = await pgService.getRooms(floorId);
      setRooms(roomsData);
    } catch (error) {
      console.error('Error creating room:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) return (
    <div className="d-flex justify-content-center p-5"><div className="spinner-border text-primary"></div></div>
  );

  return (
    <div className="fade-in">
      <div className="d-flex align-items-center mb-4">
        <button className="btn btn-light me-3 rounded-circle" style={{ width: '40px', height: '40px' }} onClick={() => navigate(-1)}>
          <i className="bi bi-arrow-left"></i>
        </button>
        <div>
          <h3 className="fw-bold text-dark mb-1">Rooms</h3>
          <p className="text-muted mb-0">Manage rooms and beds configuration</p>
        </div>
        <button className="btn btn-primary ms-auto shadow-sm" onClick={() => setShowModal(true)}>
          <i className="bi bi-plus-lg me-2"></i>Add Room
        </button>
      </div>

      {rooms.length === 0 ? (
        <div className="text-center p-5 bg-white rounded-3 shadow-sm border border-light">
          <i className="bi bi-door-open text-muted mb-3" style={{ fontSize: '3rem' }}></i>
          <h5>No rooms found</h5>
          <button className="btn btn-outline-primary mt-2" onClick={() => setShowModal(true)}>Add your first room</button>
        </div>
      ) : (
        <div className="row g-4">
          {rooms.map((room) => (
            <div key={room.id} className="col-12 col-md-6 col-lg-4">
              <div className="card dashboard-card h-100">
                <div className="card-body p-4">
                  <div className="d-flex justify-content-between align-items-start mb-3">
                    <div className="d-flex align-items-center">
                      <div className="icon-blue stat-icon-wrapper p-2 rounded me-3" style={{ width: '40px', height: '40px' }}>
                        <i className="bi bi-door-closed fs-5"></i>
                      </div>
                      <h5 className="fw-bold mb-0">Room {room.room_number}</h5>
                    </div>
                    {room.ac_type === 'AC' ? (
                      <span className="badge bg-info-subtle text-info border border-info-subtle px-2 py-1"><i className="bi bi-snow2 me-1"></i> AC</span>
                    ) : (
                      <span className="badge bg-secondary-subtle text-secondary px-2 py-1">Non-AC</span>
                    )}
                  </div>
                  
                  <div className="d-flex justify-content-between mt-4">
                    <div>
                      <small className="text-muted d-block text-uppercase" style={{ fontSize: '0.7rem' }}>Type</small>
                      <strong className="fs-6">{room.room_type} Sharing</strong>
                    </div>
                    <div className="text-end">
                      <small className="text-muted d-block text-uppercase" style={{ fontSize: '0.7rem' }}>Available Beds</small>
                      <strong className={`fs-6 ${room.available_beds > 0 ? 'text-success' : 'text-danger'}`}>
                        {room.available_beds} / {room.total_beds}
                      </strong>
                    </div>
                  </div>
                  
                  <div className="mt-4 pt-2 border-top">
                    <Link to={`/rooms/${room.id}/beds`} className="btn btn-light border w-100 fw-medium">
                      <i className="bi bi-grid-3x3-gap-fill me-2 text-primary"></i>
                      View Bed Layout
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add Modal */}
      {showModal && (
        <>
          <div className="modal-backdrop fade show"></div>
          <div className="modal fade show d-block" tabIndex="-1">
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content border-0 shadow">
                <div className="modal-header border-bottom-0 pb-0">
                  <h5 className="modal-title fw-bold">Add New Room</h5>
                  <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
                </div>
                <div className="modal-body p-4">
                  <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                      <label className="form-label text-muted small fw-semibold">Room Number</label>
                      <input 
                        type="text" 
                        className="form-control" 
                        value={formData.room_number}
                        onChange={(e) => setFormData({...formData, room_number: e.target.value})}
                        required
                        placeholder="e.g. 101"
                      />
                    </div>
                    <div className="row mb-4">
                      <div className="col-6">
                        <label className="form-label text-muted small fw-semibold">Sharing Type</label>
                        <select 
                          className="form-select"
                          value={formData.room_type}
                          onChange={(e) => setFormData({...formData, room_type: e.target.value})}
                        >
                          <option value="Single">Single (1)</option>
                          <option value="Double">Double (2)</option>
                          <option value="Triple">Triple (3)</option>
                          <option value="Four Sharing">Four Sharing (4)</option>
                        </select>
                        <small className="form-text text-muted" style={{ fontSize: '0.7rem' }}>Auto-creates beds</small>
                      </div>
                      <div className="col-6">
                        <label className="form-label text-muted small fw-semibold">AC / Non-AC</label>
                        <select 
                          className="form-select"
                          value={formData.ac_type}
                          onChange={(e) => setFormData({...formData, ac_type: e.target.value})}
                        >
                          <option value="Non AC">Non-AC</option>
                          <option value="AC">AC</option>
                        </select>
                      </div>
                    </div>
                    <button type="submit" className="btn btn-primary w-100 py-2" disabled={isSubmitting}>
                      {isSubmitting ? 'Saving...' : 'Save Room & Generate Beds'}
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default RoomPage;
