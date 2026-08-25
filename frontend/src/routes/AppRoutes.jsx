import { Routes, Route, Navigate } from "react-router-dom";

import ProtectedRoute from "./guards/ProtectedRoute";

import PermissionRoute from "./guards/PermissionRoute";

import GuestRoute from "./guards/GuestRoute";

import AuthenticatedLayout from "../components/Layout/AuthenticatedLayout";

import Login from "../pages/Auth/Login";

import Register from "../pages/Auth/Register";

import Dashboard from "../pages/Dashboard/Dashboard";

import Profile from "../pages/Profile/Profile";

// Employees
import EmployeeList from "../pages/Employee/EmployeeList";

import EmployeeCreate from "../pages/Employee/EmployeeCreate";

import EmployeeView from "../pages/Employee/EmployeeView";

import EmployeeEdit from "../pages/Employee/EmployeeEdit";

// Departments
import DepartmentList from "../pages/Department/DepartmentList";

import DepartmentCreate from "../pages/Department/DepartmentCreate";

import DepartmentEdit from "../pages/Department/DepartmentEdit";

import DepartmentView from "../pages/Department/DepartmentView";

// Designations
import DesignationList from "../pages/Designation/DesignationList";

import DesignationCreate from "../pages/Designation/DesignationCreate";

import DesignationEdit from "../pages/Designation/DesignationEdit";

import DesignationView from "../pages/Designation/DesignationView";

// Other existing pages
import PendingLeavesPage from "../pages/Leaves/PendingLeavesPage";

import PayrollPage from "../pages/Payroll/PayrollPage";

import RolesPage from "../pages/Roles/RolesPage";

import PermissionsPage from "../pages/Permissions/PermissionsPage";

import ReportsPage from "../pages/Reports/ReportsPage";

import Unauthorized from "../pages/Errors/Unauthorized";

import { PERMISSIONS } from "../config/permissions";

const AppRoutes = () => {
  return (
    <Routes>
      {/* =================================================
                GUEST
            ================================================= */}

      <Route element={<GuestRoute />}>
        <Route path="/login" element={<Login />} />
      </Route>

      <Route path="/register" element={<Register />} />

      {/* =================================================
                AUTHENTICATED APPLICATION
            ================================================= */}

      <Route element={<ProtectedRoute />}>
        <Route element={<AuthenticatedLayout />}>
          {/* =================================================
                        DASHBOARD
                    ================================================= */}

          <Route path="/dashboard" element={<Dashboard />} />

          {/* =================================================
                        PROFILE
                    ================================================= */}

          <Route path="/profile" element={<Profile />} />

          {/* =================================================
                        EMPLOYEES
                    ================================================= */}

          <Route
            element={
              <PermissionRoute permission={PERMISSIONS.EMPLOYEES.VIEW} />
            }
          >
            <Route path="/employees" element={<EmployeeList />} />

            <Route path="/employees/:id" element={<EmployeeView />} />
          </Route>

          {/* Employee Create */}

          <Route
            element={
              <PermissionRoute permission={PERMISSIONS.EMPLOYEES.CREATE} />
            }
          >
            <Route path="/employees/create" element={<EmployeeCreate />} />
          </Route>

          {/* Employee Update */}

          <Route
            element={
              <PermissionRoute permission={PERMISSIONS.EMPLOYEES.UPDATE} />
            }
          >
            <Route path="/employees/edit/:id" element={<EmployeeEdit />} />
          </Route>

          {/* =================================================
                        DEPARTMENTS
                    ================================================= */}

          <Route
            element={
              <PermissionRoute permission={PERMISSIONS.DEPARTMENTS.VIEW} />
            }
          >
            <Route path="/departments" element={<DepartmentList />} />

            <Route path="/departments/:id" element={<DepartmentView />} />
          </Route>

          {/* Department Create */}

          <Route
            element={
              <PermissionRoute permission={PERMISSIONS.DEPARTMENTS.CREATE} />
            }
          >
            <Route path="/departments/create" element={<DepartmentCreate />} />
          </Route>

          {/* Department Update */}

          <Route
            element={
              <PermissionRoute permission={PERMISSIONS.DEPARTMENTS.UPDATE} />
            }
          >
            <Route path="/departments/:id/edit" element={<DepartmentEdit />} />
          </Route>

          {/* =================================================
                        DESIGNATIONS
                    ================================================= */}

          <Route
            element={
              <PermissionRoute permission={PERMISSIONS.DESIGNATIONS.VIEW} />
            }
          >
            <Route path="/designations" element={<DesignationList />} />

            <Route path="/designations/:id" element={<DesignationView />} />
          </Route>

          {/* Designation Create */}

          <Route
            element={
              <PermissionRoute permission={PERMISSIONS.DESIGNATIONS.CREATE} />
            }
          >
            <Route
              path="/designations/create"
              element={<DesignationCreate />}
            />
          </Route>

          {/* Designation Update */}

          <Route
            element={
              <PermissionRoute permission={PERMISSIONS.DESIGNATIONS.UPDATE} />
            }
          >
            <Route
              path="/designations/:id/edit"
              element={<DesignationEdit />}
            />
          </Route>

          {/* =================================================
                        ROLES
                    ================================================= */}

          <Route
            element={<PermissionRoute permission={PERMISSIONS.ROLES.VIEW} />}
          >
            <Route path="/roles" element={<RolesPage />} />
          </Route>

          {/* =================================================
                        PERMISSIONS
                    ================================================= */}

          <Route
            element={
              <PermissionRoute permission={PERMISSIONS.PERMISSIONS.VIEW} />
            }
          >
            <Route path="/permissions" element={<PermissionsPage />} />
          </Route>

          {/* =================================================
                        LEAVE MANAGEMENT
                    ================================================= */}

          <Route
            element={<PermissionRoute permission={PERMISSIONS.LEAVE.APPROVE} />}
          >
            <Route path="/leaves/approvals" element={<PendingLeavesPage />} />
          </Route>

          {/* =================================================
                        PAYROLL
                    ================================================= */}

          <Route
            element={<PermissionRoute permission={PERMISSIONS.PAYROLL.VIEW} />}
          >
            <Route path="/payroll" element={<PayrollPage />} />
          </Route>

          {/* =================================================
                        REPORTS
                    ================================================= */}

          <Route
            element={<PermissionRoute permission={PERMISSIONS.REPORTS.VIEW} />}
          >
            <Route path="/reports/employees" element={<ReportsPage />} />

            <Route path="/reports/attendance" element={<ReportsPage />} />

            <Route path="/reports/payroll" element={<ReportsPage />} />
          </Route>
        </Route>
      </Route>

      {/* =================================================
                ERRORS
            ================================================= */}

      <Route path="/unauthorized" element={<Unauthorized />} />

      {/* =================================================
                DEFAULT
            ================================================= */}

      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
};

export default AppRoutes;
