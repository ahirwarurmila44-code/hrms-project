import { Navigate } from "react-router-dom";

import useAuth from "../../hooks/useAuth";
import {
    getDashboardPath,
} from "../../utils/dashboardResolver";

const DashboardRedirect = () => {
    const { user, loading } = useAuth();

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                Loading...
            </div>
        );
    }

    return (
        <Navigate
            to={getDashboardPath(user)}
            replace
        />
    );
};

export default DashboardRedirect;