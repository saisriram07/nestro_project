// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';

// Pages
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import PGListPage from './pages/PGListPage';
import BuildingPage from './pages/BuildingPage';
import FloorPage from './pages/FloorPage';
import RoomPage from './pages/RoomPage';
import BedViewPage from './pages/BedViewPage';
import TenantPage from './pages/TenantPage';
import ReminderPage from './pages/ReminderPage';

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        
        {/* Protected Routes directly under Layout component */}
        <Route path="/" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="pgs" element={<PGListPage />} />
          <Route path="pgs/:pgId/buildings" element={<BuildingPage />} />
          <Route path="buildings/:buildingId/floors" element={<FloorPage />} />
          <Route path="floors/:floorId/rooms" element={<RoomPage />} />
          <Route path="rooms/:roomId/beds" element={<BedViewPage />} />
          <Route path="tenants" element={<TenantPage />} />
          <Route path="reminders" element={<ReminderPage />} />
        </Route>

        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
