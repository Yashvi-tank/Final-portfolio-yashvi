import React, { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { watchAuth } from "./firebase";

/**
 * Wrap any element that must only render for the admin.
 * It listens to Firebase auth; while checking we show a tiny loader.
 */
export default function ProtectedRoute({ children }) {
  const [allowed, setAllowed] = useState(null); // null = checking, true = ok, false = blocked

  useEffect(() => {
    const stop = watchAuth((user) => {
      setAllowed(!!user); // watchAuth already filters to your admin email
    });
    return stop;
  }, []);

  if (allowed === null) {
    return (
      <div style={{ padding: "3rem", textAlign: "center" }}>
        Checking permissions…
      </div>
    );
  }

  if (!allowed) {
    return <Navigate to="/admin-login" replace />;
  }

  return children;
}
