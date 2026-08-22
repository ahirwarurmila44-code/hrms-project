import { Routes, Route, Navigate } from "react-router-dom";

// Public
import Login from "../pages/Auth/Login";
import Register from "../pages/Auth/Register";

// Dashboard
import Dashboard from "../pages/Dashboard/Dashboard";

// Employee
import EmployeeList from "../pages/Employee/EmployeeList";

// Layout
import DashboardLayout from "../components/Layout/DashboardLayout";

// Guard
import ProtectedRoute from "./ProtectedRoute";

// Pages
import Profile from "../pages/Profile/Profile";
import Attendance from "../pages/Attendance/Attendance";
import Leave from "../pages/Leave/Leave";
import Payslips from "../pages/Payslips/Payslips";

const AppRoutes = () => {
  return (
    <Routes>
     
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />

          <Route path="/profile" element={<Profile />} />

          <Route path="/attendance" element={<Attendance />} />

          <Route path="/leave" element={<Leave />} />

          <Route path="/payslips" element={<Payslips />} />

          <Route path="/employees" element={<EmployeeList />} />
        </Route>
      </Route>

      <Route path="/" element={<Navigate to="/dashboard" replace />} />

      <Route
        path="*"
        element={
          <div className="min-h-screen flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-4xl font-bold">404</h1>

              <p className="mt-2 text-gray-500">Page Not Found</p>
            </div>
          </div>
        }
      />
    </Routes>
  );
};

export default AppRoutes;
