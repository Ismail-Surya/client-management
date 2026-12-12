import type { ReactNode } from "react";
import { useAuth } from "./AuthContext";
import { Navigate, useLocation } from "react-router-dom";

export const PublicOnlyRoute = ({ children }: {children: ReactNode}) => {

    const { isAuthenticated, loading } = useAuth();

    const location = useLocation();

    if (loading) return <div style = {{ padding: 24 }} >Loading ...</div>;

    if (isAuthenticated) {

        // If we got here from a protected route, honor the intended destination.
        // Otherwise defaults to /clients.

        const from = (location.state as { from?: { pathname: string } } | null)?.from?.pathname;

        return <Navigate to = { from ?? "/clients" } replace />;
    }

    return <>{ children }</>

}