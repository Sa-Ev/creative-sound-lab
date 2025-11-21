import React from "react";
import {Navigate} from "react-router-dom";

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export function ProtectedRoute({children}: ProtectedRouteProps) {
  // Check token in sessionStorage
  const isAuthenticated = !!sessionStorage.getItem("adminToken");

  // If no token, redirect to login page
  if (!isAuthenticated) {
    return (
      <Navigate
        to="/app-data"
        replace
      />
    );
  }

  // If authenticated, render the protected component
  return (
    <>
      {children}
    </>
  );
}
