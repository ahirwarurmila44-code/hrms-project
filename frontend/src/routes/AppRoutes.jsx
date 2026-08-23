import { Routes, Route, Navigate } from "react-router-dom";

import ProtectedRoute from "./guards/ProtectedRoute";
import GuestRoute from "./guards/GuestRoute";

import AuthenticatedLayout from "../components/Layout/AuthenticatedLayout";

import Login from "../pages/Auth/Login";
import Register from "../pages/Auth/Register";
import Dashboard from "../pages/Dashboard/Dashboard";

// import EmployeeList from "../pages/Employee/EmployeeList";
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

            <Route
                path="/employees/create"
                element={
                    <ProtectedRoute>
                        <EmployeeCreate />
                    </ProtectedRoute>
                }
            />

          {/* Employees */}
          <Route path="/employees" element={<Employees />} />
        </Route>
      </Route>

            <Route
                path="/employees/:id"
                element={<EmployeeView />}
            />

            <Route
                path="/employees/edit/:id"
                element={<EmployeeEdit />}
            />
        {/* </Routes>
    ); */}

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
        {/* </Routes>
    );
}; */}

          {/* Employees */}
          <Route path="/employees" element={<Employees />} />
        {/* </Route> */}
      {/* </Route> */}

         {  /*===========================
                ERROR
            ============================================ */}

      <Route path="/unauthorized" element={<Unauthorized />} />

      {/* ============================================
                DEFAULT
            ============================================ */}

      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}

export default AppRoutes;
