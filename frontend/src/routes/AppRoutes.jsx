import { Routes, Route, Navigate } from "react-router-dom";
<<<<<<< HEAD
=======

import ProtectedRoute from "./guards/ProtectedRoute";
import GuestRoute from "./guards/GuestRoute";

import AuthenticatedLayout from "../components/Layout/AuthenticatedLayout";

>>>>>>> origin/main
import Login from "../pages/Auth/Login";
import Register from "../pages/Auth/Register";
import Dashboard from "../pages/Dashboard/Dashboard";
<<<<<<< HEAD
import EmployeeList from "../pages/Employee/EmployeeList";
import ProtectedRoute from "./ProtectedRoute";
import EmployeeCreate from "../pages/Employee/EmployeeCreate";
import EmployeeView from "../pages/Employee/EmployeeView";
import EmployeeEdit from "../pages/Employee/EmployeeEdit";
=======
import Profile from "../pages/Profile/Profile";
import Employees from "../pages/Employees/Employees";

import Unauthorized from "../pages/Errors/Unauthorized";
>>>>>>> origin/main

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

<<<<<<< HEAD
            <Route
                path="/employees/create"
                element={
                    <ProtectedRoute>
                        <EmployeeCreate />
                    </ProtectedRoute>
                }
            />

            {/* 404 */}
            <Route
                path="*"
                element={
                    <h2 className="text-center mt-5">
                        404 - Page Not Found
                    </h2>
                }
            />

            <Route
                path="/employees/:id"
                element={<EmployeeView />}
            />

            <Route
                path="/employees/edit/:id"
                element={<EmployeeEdit />}
            />
        </Routes>
    );
=======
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
>>>>>>> origin/main
};

export default AppRoutes;
