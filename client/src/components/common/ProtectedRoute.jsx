import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Spinner } from 'react-bootstrap';
/**
 * Component to protect routes based on login status and role.
 */
const ProtectedRoute = ({ requiredRole }) => {
  const { user, loading } = useAuth();
  if (loading) {
    return <div className="text-center py-5"><Spinner animation="border" variant="primary" /></div>; 
  }
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  if (requiredRole && user.role !== requiredRole) {
    return <Navigate to="/" replace state={{ denied: true }} />;
  }
  return <Outlet />;
};
export default ProtectedRoute;