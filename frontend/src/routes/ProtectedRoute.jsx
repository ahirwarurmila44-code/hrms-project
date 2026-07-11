import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = ({ children }) => {
    const { user, loading } = useAuth();

    // Show loading while checking authentication
    if (loading) {
        return (
            <div className="d-flex justify-content-center align-items-center vh-100">
                <h5>Loading...</h5>
            </div>
        );
    }

    // Redirect unauthenticated users to login
    if (!user) {
        return <Navigate to="/login" replace />;
    }

    // Render protected component
    return children;
};

export default ProtectedRoute;