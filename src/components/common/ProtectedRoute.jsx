import React from "react";
import { Navigate } from "react-router-dom";

function ProtectedRoute({ allowedRoles = [], children }) {
  let authData = null;

  try {
    authData = JSON.parse(localStorage.getItem("auth") || "null");
  } catch (error) {
    console.error("Invalid auth data:", error);
  }

  const userRole = authData?.user?.role;

  // Not authenticated at all
  if (!authData || !userRole) {
    return <Navigate to="/login" replace />;
  }

  // Authenticated but not permitted for this route
  if (!allowedRoles.includes(userRole)) {
    return <Navigate to="/pnf" replace />;
  }

  return children;
}

export default ProtectedRoute;