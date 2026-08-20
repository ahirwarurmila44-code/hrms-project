import { Routes, Route, Navigate } from "react-router-dom";

<<<<<<< HEAD
import Login from "../pages/Auth/Login";
import Register from "../pages/Auth/Register";

import Dashboard from "../pages/Dashboard/Dashboard";
import EmployeeList from "../pages/Employee/EmployeeList";

=======
// Auth Pages
import Login from "../pages/Auth/Login";
import Register from "../pages/Auth/Register";

// Dashboard
import Dashboard from "../pages/Dashboard/Dashboard";

// Route Guard
>>>>>>> feature/authentication
import ProtectedRoute from "./ProtectedRoute";

const AppRoutes = () => {
    return (
        <Routes>

<<<<<<< HEAD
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
=======
            {/* ==============================
                PUBLIC ROUTES
            =============================== */}
>>>>>>> feature/authentication

            <Route
                path="/login"
                element={<Login />}
            />

<<<<<<< HEAD
            {/* Protected Routes */}
            <Route
                path="/dashboard"
                element={
                    <ProtectedRoute>
                        <Dashboard />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/employees"
                element={
                    <ProtectedRoute>
                        <EmployeeList />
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
=======
            <Route
                path="/register"
                element={<Register />}
            />


            {/* ==============================
                PROTECTED ROUTES
            =============================== */}

            <Route element={<ProtectedRoute />}>

                <Route
                    path="/dashboard"
                    element={<Dashboard />}
                />

            </Route>


            {/* ==============================
                ROOT ROUTE
            =============================== */}

            <Route
                path="/"
                element={
                    <Navigate
                        to="/dashboard"
                        replace
                    />
                }
            />


            {/* ==============================
                404 / UNKNOWN ROUTES
            =============================== */}

            <Route
                path="*"
                element={
                    <Navigate
                        to="/dashboard"
                        replace
                    />
>>>>>>> feature/authentication
                }
            />

        </Routes>
    );
};

export default AppRoutes;