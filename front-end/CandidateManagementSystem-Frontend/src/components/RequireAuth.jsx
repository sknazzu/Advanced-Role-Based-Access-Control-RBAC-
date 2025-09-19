// 
// components/RequireAuth.jsx
import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import authService from '../services/authService';

const RequireAuth = ({ children, allowedRoles }) => {
  const user = authService.getCurrentUser();
  const location = useLocation();

  if (!user) return <Navigate to="/login" state={{ from: location }} replace />;

  if (allowedRoles && !allowedRoles.map(r => r.toUpperCase()).includes(user.role)) {
    return <div style={{ padding: 20 }}>Unauthorized — you don't have access to this page.</div>;
  }

  return children;
};

export default RequireAuth;
