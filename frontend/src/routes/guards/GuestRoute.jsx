import { Navigate, Outlet } from "react-router-dom";
// import { useAuth } from "../../hooks/useAuth";

import { useAuth } from "../../context/AuthContext";
const GuestRoute = () => {
  const { user, loading } = useAuth();

  /*
   * Wait for authentication check.
   */
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-amber-400" />

          <p className="text-sm text-gray-500">Loading...</p>
        </div>
      </div>
    );
  }

  /*
   * Already authenticated.
   */
  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  /*
   * Guest.
   */
  return <Outlet />;
};

export default GuestRoute;
