import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { isAuthConfigured, useOptionalAuth } from "./useAuth";

export const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { isAuthenticated, isLoading, isDemoMode } = useOptionalAuth();
  const location = useLocation();

  if (!isAuthConfigured() || isDemoMode) {
    return <>{children}</>;
  }

  if (isLoading) {
    return (
      <div className="container">
        <div className="section-box">Loading workspace…</div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <>{children}</>;
};
