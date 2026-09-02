import React from "react";

function RoleComponent({
  allowedRoles = [],
  children,
  fallback = null,
}) {
  let authData = null;

  try {
    authData = JSON.parse(
      localStorage.getItem("auth") || "null"
    );
  } catch (error) {
    console.error("Invalid auth data:", error);
  }

  const userRole = authData?.user?.role;

  const hasAccess = allowedRoles.includes(userRole);

  if (!hasAccess) {
    return fallback;
  }

  return children;
}

export default RoleComponent;
