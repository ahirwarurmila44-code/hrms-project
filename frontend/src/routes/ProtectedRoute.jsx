import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";


const ProtectedRoute = (children) => {
  const location = useLocation();
  const token = localStorage.getItem("hrms_token");
  const { loading, isAuthenticated } = useAuth();

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // User is not authenticated
  if (!token) {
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
  // User is authenticated
  return <Outlet />;
  return children;
};

export default ProtectedRoute;
// export default function ProtectedRoute({ children }) {
//     const { loading, isAuthenticated } = useAuth();

//     if (loading) {
//         return <div>Loading...</div>;
//     }

//     if (!isAuthenticated) {
//         return <Navigate to="/login" replace />;
//     }

//     return children;
// }
