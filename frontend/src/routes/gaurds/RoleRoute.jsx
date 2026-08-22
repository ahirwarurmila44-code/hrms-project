import { Navigate, Outlet } from "react-router-dom";

import { useAuth } from "../../hooks/useAuth";

const RoleRoute = ({ roles = [] }) => {
  const { user, loading, hasRole } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        Checking authorization...
      </div>
    );
  }

  /**
   * Authentication guard
   */
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  /**
   * Authorization guard
   */
  if (!hasRole(roles)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />;
};

export default RoleRoute;
