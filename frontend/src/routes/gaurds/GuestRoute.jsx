import { Navigate, Outlet } from "react-router-dom";

import { useAuth } from "../../hooks/useAuth";

const GuestRoute = () => {
  const { user, loading } = useAuth();

  /**
   * Wait for authentication check.
   */
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-gray-500">Loading...</div>
      </div>
    );
  }

  /**
   * Already authenticated.
   */
  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  /**
   * Guest.
   */
  return <Outlet />;
};

export default GuestRoute;
