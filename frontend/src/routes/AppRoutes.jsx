import { Routes, Route, Navigate } from "react-router-dom";
import Login from "../pages/Auth/Login";
import Register from "../pages/Auth/Register";
import Dashboard from "../pages/Dashboard/Dashboard";
import EmployeeList from "../pages/Employee/EmployeeList";
import ProtectedRoute from "./ProtectedRoute";
import EmployeeCreate from "../pages/Employee/EmployeeCreate";
import EmployeeView from "../pages/Employee/EmployeeView";
import EmployeeEdit from "../pages/Employee/EmployeeEdit";
import DepartmentList
    from "../pages/Department/DepartmentList";

import DepartmentCreate
    from "../pages/Department/DepartmentCreate";

import DepartmentEdit
    from "../pages/Department/DepartmentEdit";

import DepartmentView
    from "../pages/Department/DepartmentView";

import DesignationList
    from "../pages/Designation/DesignationList";

import DesignationCreate
    from "../pages/Designation/DesignationCreate";

import DesignationEdit
    from "../pages/Designation/DesignationEdit";

import DesignationView
    from "../pages/Designation/DesignationView";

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

            <Route
                path="/departments"
                element={<DepartmentList />}
            />

            <Route
                path="/departments/create"
                element={<DepartmentCreate />}
            />

            <Route
                path="/departments/:id"
                element={<DepartmentView />}
            />

            <Route  
                path="/departments/:id/edit"
                element={<DepartmentEdit />}
            />

            <Route
    path="/designations"
    element={
        <DesignationList />
    }
/>

<Route
    path="/designations/create"
    element={
        <DesignationCreate />
    }
/>

<Route
    path="/designations/:id"
    element={
        <DesignationView />
    }
/>

<Route
    path="/designations/:id/edit"
    element={
        <DesignationEdit />
    }
/>
        </Routes>
    );
};

export default AppRoutes;