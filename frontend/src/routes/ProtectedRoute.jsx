import { Navigate, Outlet, useLocation } from "react-router-dom";

import { useAuth } from "../../hooks/useAuth";

const ProtectedRoute = () => {

    const {
        user,
        loading,
    } = useAuth();

    const location =
        useLocation();

    /**
     * Authentication is still being checked.
     *
     * Do NOT redirect yet.
     */
    if (loading) {

        return (
            <div className="flex min-h-screen items-center justify-center">
                <div className="text-gray-500">
                    Checking authentication...
                </div>
            </div>
        );
    }

    /**
     * User is NOT authenticated.
     */
    if (!user) {

        return (
            <Navigate
                to="/login"
                replace
                state={{
                    from: location,
                }}
            />
        );
    }

    /**
     * User authenticated.
     */
    return <Outlet />;
};

export default ProtectedRoute;