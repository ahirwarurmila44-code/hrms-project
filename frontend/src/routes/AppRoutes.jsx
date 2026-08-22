import { Routes, Route } from "react-router-dom";

import ProtectedRoute from "./guards/ProtectedRoute";
import GuestRoute from "./guards/GuestRoute";

import AuthenticatedLayout from "../components/Layout/AuthenticatedLayout";
import Login from "../pages/Auth/Login";
import Dashboard from "../pages/Dashboard/Dashboard";
import Profile from "../pages/Profile/Profile";
import Employees from "../pages/Employees/Employees";
import Unauthorized from "../pages/Errors/Unauthorized";
import ProtectedRoute from "./ProtectedRoute";

const AppRoutes = () => {
  return (
    <Routes>
      {/* ================================================= */}
      {/* GUEST ROUTES */}
      {/* ================================================= */}
      <Route element={<GuestRoute />}>
        <Route path="/login" element={<Login />} />
      </Route>

      {/* ================================================= */}
      {/* PROTECTED ROUTES */}
      {/* ================================================= */}

            {/* Default Route */}
            <Route
                path="/"
                element={<Navigate to="/register" replace />}
            />

            {/* Public Routes */}
            <Route
                path="/register"
                element={<Register />}
            />

      <Route element={<ProtectedRoute />}>
        {/* ================================================= */}
        {/* AUTHENTICATED LAYOUT */}
        {/* ================================================= */}

        <Route element={<AuthenticatedLayout />}>
          {/* Dashboard */}
            {/* Protected Routes */}
            <Route
                path="/dashboard"
                element={
                    <ProtectedRoute>
                        <Dashboard />
                    </ProtectedRoute>
                }
            />
          <Route path="/dashboard" element={<Dashboard />} />

          {/* Profile */}

          <Route path="/profile" element={<Profile />} />

          {/* Employees */}

          <Route path="/employees" element={<Employees />} />
        </Route>
      </Route>

      {/* ================================================= */}
      {/* ERROR ROUTES */}
      {/* ================================================= */}

      <Route path="/unauthorized" element={<Unauthorized />} />
    </Routes>
  );
 }
//             />

//         </Routes>
//     );
// >>>>>>> develop
// };

export default AppRoutes;
