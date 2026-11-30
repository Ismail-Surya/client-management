import type { ReactNode } from "react";
import { useAuth } from "./AuthContext";
import { Navigate } from "react-router-dom";

export const PublicOnlyRoute = ({ children }: {children: ReactNode}) => {

    const { isAuthenticated, loading } = useAuth();

    if (loading) return <div style = {{ padding: 24 }} >Loading ...</div>;

    if (isAuthenticated) return <Navigate to = "/clients" replace />;

    return <>{ children }</>

}