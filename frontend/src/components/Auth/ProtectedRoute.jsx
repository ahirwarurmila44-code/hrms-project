import {
    Navigate,
    Outlet,
} from "react-router-dom";

import { useAuth } from "../../hooks/useAuth";

const ProtectedRoute = () => {
    const {
        user,
        loading,
    } = useAuth();

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="text-gray-600">
                    Loading...
                </div>
            </div>
        );
    }

    if (!user) {
        return (
            <Navigate
                to="/login"
                replace
            />
        );
    }

    return <Outlet />;
};

export default ProtectedRoute;