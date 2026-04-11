import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

interface ProtectedRouteProps {
    allowedRoles?: ('cliente' | 'confeiteira' | 'entregador')[];
    allowGuest?: boolean;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ allowedRoles, allowGuest = false }) => {
    const { isLoggedIn, user } = useAuth();

    if (!isLoggedIn) {
        if (allowGuest) return <Outlet />;
        return <Navigate to="/login" replace />;
    }

    const role = user?.role as 'cliente' | 'confeiteira' | 'entregador' | undefined;

    if (allowedRoles && role) {
        if (!allowedRoles.includes(role)) {
            if (role === 'confeiteira') return <Navigate to="/vendedor" replace />;
            if (role === 'entregador') return <Navigate to="/entregador" replace />;
            return <Navigate to="/" replace />;
        }
    }

    return <Outlet />;
};
