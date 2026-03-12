import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import ProtectedRoute from './routes/ProtectedRoute';
import Login from './pages/auth/Login';
import AdminDashboard from './pages/admin/AdminDashboard';
import ManageDoctors from './pages/admin/ManageDoctors';
import ManageReceptionists from './pages/admin/ManageReceptionists';
import Scheduler from './pages/receptionist/Scheduler';

import DoctorDashboard from './pages/doctor/DoctorDashboard';

const AppContent = () => {
  const { user, loading } = useAuth();

  if (loading) return null;

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        
        <Route path="/admin" element={
          <ProtectedRoute allowedRoles={['SUPER_ADMIN']}>
            <AdminDashboard />
          </ProtectedRoute>
        } />

        <Route path="/admin/manage-doctors" element={
          <ProtectedRoute allowedRoles={['SUPER_ADMIN']}>
            <ManageDoctors />
          </ProtectedRoute>
        } />
        
        <Route path="/admin/manage-receptionists" element={
          <ProtectedRoute allowedRoles={['SUPER_ADMIN']}>
            <ManageReceptionists />
          </ProtectedRoute>
        } />

        
        <Route path="/doctor" element={
          <ProtectedRoute allowedRoles={['DOCTOR']}>
            <DoctorDashboard />
          </ProtectedRoute>
        } />
        
        <Route path="/receptionist" element={
          <ProtectedRoute allowedRoles={['RECEPTIONIST']}>
            <Scheduler />
          </ProtectedRoute>
        } />

        <Route path="/" element={
          user ? (
            user.role === 'SUPER_ADMIN' ? <Navigate to="/admin" /> :
            user.role === 'DOCTOR' ? <Navigate to="/doctor" /> :
            <Navigate to="/receptionist" />
          ) : <Navigate to="/login" />
        } />
      </Routes>
    </Router>
  );
};

const App = () => {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
};

export default App;
