import type { ReactNode } from "react";
import { useAuth } from "./AuthContext";
import { Navigate, useLocation } from "react-router-dom";

export function GroupRoute({
  group,
  children,
}: {
  group: string;
  children: ReactNode;
}) {
  const { isAuthenticated, loading, hasGroup } = useAuth();

  const location = useLocation();

  if (loading) {
    return <div style = { { padding: 24 } }>Loading ...</div>;
  }

  if (!isAuthenticated) {

    // Preserve intended destination so LoginPage can send the user back

    return <Navigate to="/login" state = { { from: location } } replace />;
  }

  if (!hasGroup(group)) {
    return <Navigate to="/clients" replace />;
  }

  return <>{children}</>;
}