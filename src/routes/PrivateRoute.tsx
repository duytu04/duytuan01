import React from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { useSystemStore } from '../store/systemStore';
import type { UserRole } from '../store/authStore';

interface PrivateRouteProps {
    allowedRoles?: UserRole[];
}

const PrivateRoute: React.FC<PrivateRouteProps> = ({ allowedRoles }) => {
    const { isAuthenticated, user } = useAuthStore();
    const { currentState } = useSystemStore();
    const location = useLocation();

    // 1. Not authenticated
    if (!isAuthenticated || !user) {
        return <Navigate to="/Login" state={{ from: location }} replace />;
    }

    // 2. State Guard: Nếu là PEACETIME, công dân (CITIZEN) không được dùng App
    if (currentState === 'PEACETIME' && user.role === 'CITIZEN') {
        return <Navigate to="/Unauthorized" replace />;
    }

    // 3. State Guard: Nếu là LOCKDOWN, chặn hết trừ ADMIN (Ví dụ mở rộng)
    if (currentState === 'LOCKDOWN' && user.role !== 'NATIONAL_ADMIN') {
        return <Navigate to="/Unauthorized" replace />;
    }

    // 4. Role Guard thông thường
    if (allowedRoles && !allowedRoles.includes(user.role)) {
        return <Navigate to="/Unauthorized" replace />;
    }

    return <Outlet />;
};

export default PrivateRoute;
