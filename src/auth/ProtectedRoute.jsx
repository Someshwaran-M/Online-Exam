import React from 'react';
import { Navigate } from 'react-router-dom';

export default function ProtectedRoute({ user, roleRequired, children }) {
  if (!user) return <Navigate to="/" replace />;
  if (roleRequired && user.role !== roleRequired) return <Navigate to="/" replace />;
  return children;
}
