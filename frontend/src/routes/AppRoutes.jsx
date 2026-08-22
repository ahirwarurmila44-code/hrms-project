import { Routes, Route } from "react-router-dom";

import ProtectedRoute from "./guards/ProtectedRoute";

import GuestRoute from "./guards/GuestRoute";

import PermissionRoute from "./guards/PermissionRoute";

import Login from "../pages/Auth/Login";

import Dashboard from "../pages/Dashboard/Dashboard";

import Profile from "../pages/Profile/Profile";

import Employees from "../pages/Employees/Employees";

import Unauthorized from "../pages/Errors/Unauthorized";

const AppRoutes = () => {
  return (
    <Routes>
      {/* Guest */}

      <Route element={<GuestRoute />}>
        <Route path="/login" element={<Login />} />
      </Route>

      {/* Authenticated */}

      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/profile" element={<Profile />} />

        {/* Employee permission */}

        <Route element={<PermissionRoute permission="employees.view" />}>
          <Route path="/employees" element={<Employees />} />
        </Route>
      </Route>

      {/* Errors */}

      <Route path="/unauthorized" element={<Unauthorized />} />
    </Routes>
  );
};

export default AppRoutes;
