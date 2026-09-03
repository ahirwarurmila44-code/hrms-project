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

import ReportsPage from "../pages/Reports/ReportsPage";

import Unauthorized from "../pages/Errors/Unauthorized";

import { PERMISSIONS } from "../config/permissions";

// =================================================
// USERS
// =================================================

import UserList from "../pages/User/UserList";

import UserCreate from "../pages/User/UserCreate";

import UserView from "../pages/User/UserView";

import UserEdit from "../pages/User/UserEdit";

// =================================================
// ROLES
// =================================================

import RoleList from "../pages/Role/RoleList";

import RoleCreate from "../pages/Role/RoleCreate";

import RoleEdit from "../pages/Role/RoleEdit";

import RoleView from "../pages/Role/RoleView";

// =================================================
// PERMISSIONS
// =================================================

import PermissionList from "../pages/Permission/PermissionList";

import PermissionCreate from "../pages/Permission/PermissionCreate";

import PermissionEdit from "../pages/Permission/PermissionEdit";

import PermissionView from "../pages/Permission/PermissionView";
import EditProfile from "../pages/Profile/EditProfile";
import ChangePassword from "../pages/Profile/ChangePassword";
import Settings from "../pages/Profile/Settings";
import LoginActivity from "../pages/Profile/LoginActivity";
import Attendance from "../pages/Attendance/Attendance";
import Leaves from "../pages/Leaves/Leaves";
import ApplyLeave from "../pages/Leaves/ApplyLeave";
import LeaveDetail from "../pages/Leaves/LeaveDetails";

import Payroll from "../pages/Payroll/Payroll";
import PayrollDetail from "../pages/Payroll/PayrollDetail";

import PayrollList from "../pages/Payroll/PayrollList";
import PayrollCreate from "../pages/Payroll/PayrollCreate";
import PayrollEdit from "../pages/Payroll/PayrollEdit";
import PayrollProcess from "../pages/Payroll/PayrollProcess";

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
          <Route path="/profile/edit" element={<EditProfile />} />
          <Route path="/change-password" element={<ChangePassword />} />

          <Route path="/settings" element={<Settings />} />

          <Route path="/activity" element={<LoginActivity />} />

          <Route path="/attendance" element={<Attendance />} />

          <Route path="/leaves" element={<Leaves />} />

          <Route path="/leaves/apply" element={<ApplyLeave />} />
          <Route path="/leaves/:id" element={<LeaveDetail />} />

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

          {/* Role List + View */}

          <Route
            element={<PermissionRoute permission={PERMISSIONS.ROLES.VIEW} />}
          >
            <Route path="/roles" element={<RoleList />} />

            <Route path="/roles/:id" element={<RoleView />} />
          </Route>

          {/* Role Create */}

          <Route
            element={<PermissionRoute permission={PERMISSIONS.ROLES.CREATE} />}
          >
            <Route path="/roles/create" element={<RoleCreate />} />
          </Route>

          {/* Role Update */}

          <Route
            element={<PermissionRoute permission={PERMISSIONS.ROLES.UPDATE} />}
          >
            <Route path="/roles/:id/edit" element={<RoleEdit />} />
          </Route>

          {/* =================================================
                        PERMISSIONS
                    ================================================= */}

          {/* Permission List + View */}

          <Route
            element={
              <PermissionRoute permission={PERMISSIONS.PERMISSIONS.VIEW} />
            }
          >
            <Route path="/permissions" element={<PermissionList />} />

            <Route path="/permissions/:id" element={<PermissionView />} />
          </Route>

          {/* Permission Create */}

          <Route
            element={
              <PermissionRoute permission={PERMISSIONS.PERMISSIONS.CREATE} />
            }
          >
            <Route path="/permissions/create" element={<PermissionCreate />} />
          </Route>

          {/* Permission Update */}

          <Route
            element={
              <PermissionRoute permission={PERMISSIONS.PERMISSIONS.UPDATE} />
            }
          >
            <Route path="/permissions/:id/edit" element={<PermissionEdit />} />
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
            {/* <Route path="/payroll" element={<PayrollPage />} /> */}
            <Route path="/payroll" element={<Payroll />} />
          </Route>

          {/* <Route path="/payroll" element={<Payroll />} /> */}

          <Route path="/payroll/:id" element={<PayrollDetail />} />

          <Route
            path="/payroll/manage"
            element={
              <PermissionRoute permission="payroll.view">
                <PayrollList />
              </PermissionRoute>
            }
          />

          <Route
            path="/payroll/manage/create"
            element={
              <PermissionRoute permission="payroll.create">
                <PayrollCreate />
              </PermissionRoute>
            }
          />

          <Route
            path="/payroll/manage/:id/edit"
            element={
              <PermissionRoute permission="payroll.update">
                <PayrollEdit />
              </PermissionRoute>
            }
          />

          <Route path="/payroll/:id/process" element={<PayrollProcess />} />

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

          {/* =================================================
                        USERS
                    ================================================= */}

          {/* User List + View */}

          <Route
            element={<PermissionRoute permission={PERMISSIONS.USERS.VIEW} />}
          >
            <Route path="/users" element={<UserList />} />

            <Route path="/users/:id" element={<UserView />} />
          </Route>

          {/* User Create */}

          <Route
            element={<PermissionRoute permission={PERMISSIONS.USERS.CREATE} />}
          >
            <Route path="/users/create" element={<UserCreate />} />
          </Route>

          {/* User Update */}

          <Route
            element={<PermissionRoute permission={PERMISSIONS.USERS.UPDATE} />}
          >
            <Route path="/users/:id/edit" element={<UserEdit />} />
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
