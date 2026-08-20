import { Routes, Route, Navigate } from "react-router-dom";
// Route Guard
import Login from "../pages/Auth/Login";
import Register from "../pages/Auth/Register";

import Dashboard from "../pages/Dashboard/Dashboard";
import EmployeeList from "../pages/Employee/EmployeeList";

import ProtectedRoute from "./ProtectedRoute";

const AppRoutes = () => {
    return (
        <Routes>

            {/* ==============================
                PUBLIC ROUTES
            =============================== */}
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

            <Route
                path="/login"
                element={<Login />}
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

            {/* <Route
                path="/"
                element={
                    <Navigate
                        to="/dashboard"
                        replace
                    />
                }
            /> */}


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
                }
            />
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
                }
            />

        </Routes>
    );
};

export default AppRoutes;