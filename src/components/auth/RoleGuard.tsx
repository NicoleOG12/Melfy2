import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

interface RoleGuardProps {
    children: React.ReactNode;
    allowedRoles?: ('cliente' | 'confeiteira' | 'entregador')[];
    redirectTo?: string;
}

/**
 * RoleGuard protects routes based on user roles and handles redirection 
 * to ensure a coherent flow for each user type.
 */
const RoleGuard: React.FC<RoleGuardProps> = ({ children, allowedRoles, redirectTo }) => {
    const { user, isLoggedIn } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        if (!isLoggedIn) return;

        const role = user?.role as string;

        // If user is a seller or delivery person trying to access buyer pages (like Home)
        // we redirect them to their respective dashboards.
        const isBuyerRoute = ['/', '/doces', '/sobre'].includes(location.pathname) ||
            location.pathname.startsWith('/produto/') ||
            location.pathname.startsWith('/confeitaria/');

        if (isBuyerRoute) {
            if (role === 'confeiteira') {
                navigate('/vendedor', { replace: true });
            } else if (role === 'entregador') {
                navigate('/entregador', { replace: true });
            }
        }

        // Specific role protection
        if (allowedRoles && !allowedRoles.includes(role as any)) {
            const fallback = redirectTo ||
                (role === 'confeiteira' ? '/vendedor' :
                    role === 'entregador' ? '/entregador' : '/');
            navigate(fallback, { replace: true });
        }
    }, [isLoggedIn, user, navigate, location, allowedRoles, redirectTo]);

    return <>{children}</>;
};

export default RoleGuard;
