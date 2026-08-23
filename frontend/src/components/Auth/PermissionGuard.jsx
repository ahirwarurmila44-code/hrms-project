import { Navigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

const PermissionGuard = ({
    permission,
    children,
}) => {
    const {
        user,
        loading,
        hasPermission,
    } = useAuth();

    if (loading) {
        return (
            <div className="p-6">
                Loading...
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

    if (!hasPermission(permission)) {
        return (
            <Navigate
                to="/unauthorized"
                replace
            />
        );
    }

    return children;
};

export default PermissionGuard;