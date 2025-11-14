// src/components/AdminRoute.jsx

import React from 'react';
import { Navigate } from 'react-router-dom';
import Cookies from 'js-cookie';

export default function AdminRoute({ children }) {
  const role = Cookies.get('role');

  if (!role) {
    return <Navigate to="/login" replace />;
  }

  return role === 'Admin'
    ? children
    : <Navigate to="/" replace />;
}
