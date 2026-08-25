import { Navigate, Outlet } from "react-router-dom";

import { useRole } from "../../hooks/useRole";

import { useAuth } from "../../context/AuthContext";
// import { useAuth } from "../../hooks/useAuth";

const RoleRoute = ({ roles }) => {
  const { user, loading } = useAuth();

  const { hasRole } = useRole();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        Checking authorization...
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (!hasRole(roles)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />;
};

export default RoleRoute;
