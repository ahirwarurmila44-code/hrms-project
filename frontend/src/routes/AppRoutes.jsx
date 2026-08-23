import { Routes, Route, Navigate } from "react-router-dom";

import ProtectedRoute from "./guards/ProtectedRoute";
import GuestRoute from "./guards/GuestRoute";

import AuthenticatedLayout from "../components/Layout/AuthenticatedLayout";

import Login from "../pages/Auth/Login";
import Register from "../pages/Auth/Register";

import Dashboard from "../pages/Dashboard/Dashboard";
import Profile from "../pages/Profile/Profile";
import Employees from "../pages/Employees/Employees";

import Unauthorized from "../pages/Errors/Unauthorized";

const AppRoutes = () => {
  return (
    <Routes>
      {/* ============================================
                PUBLIC / GUEST ROUTES
            ============================================ */}

      <Route element={<GuestRoute />}>
        <Route path="/login" element={<Login />} />
      </Route>

      <Route path="/register" element={<Register />} />

      {/* ============================================
                PROTECTED APPLICATION
            ============================================ */}

      <Route element={<ProtectedRoute />}>
        <Route element={<AuthenticatedLayout />}>
          {/* Dashboard */}
          <Route path="/dashboard" element={<Dashboard />} />

          {/* Profile */}
          <Route path="/profile" element={<Profile />} />

          {/* Employees */}
          <Route path="/employees" element={<Employees />} />
        </Route>
      </Route>

      {/* ============================================
                ERROR
            ============================================ */}

      <Route path="/unauthorized" element={<Unauthorized />} />

      {/* ============================================
                DEFAULT
            ============================================ */}

      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
};

export default AppRoutes;
