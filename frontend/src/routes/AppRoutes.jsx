import { Routes, Route, Navigate } from "react-router-dom";
import Login from "../pages/Auth/Login";
import Register from "../pages/Auth/Register";
import Dashboard from "../pages/Dashboard/Dashboard";
import EmployeeList from "../pages/Employee/EmployeeList";
import ProtectedRoute from "./ProtectedRoute";
import EmployeeCreate from "../pages/Employee/EmployeeCreate";
import EmployeeView from "../pages/Employee/EmployeeView";
import EmployeeEdit from "../pages/Employee/EmployeeEdit";

const AppRoutes = () => {
    return (
        <Routes>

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
};

export default AppRoutes;