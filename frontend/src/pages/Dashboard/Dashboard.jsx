// import { useAuth } from "../../hooks/useAuth";
import { useAuth } from "../../context/AuthContext";
import SuperAdminDashboard from "./roles/SuperAdminDashboard";
import HRManagerDashboard from "./roles/HRManagerDashboard";
import ManagerDashboard from "./roles/ManagerDashboard";
import EmployeeDashboard from "./roles/EmployeeDashboard";

const Dashboard = () => {
  const { user, loading, hasRole } = useAuth();
  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <p className="text-sm text-gray-500">Loading dashboard...</p>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  /*
    |--------------------------------------------------------------------------
    | Super Admin
    |--------------------------------------------------------------------------
    */

  if (hasRole("super_admin")) {
    return <SuperAdminDashboard />;
  }

  /*
    |--------------------------------------------------------------------------
    | HR Manager
    |--------------------------------------------------------------------------
    */

  if (hasRole("hr_manager")) {
    return <HRManagerDashboard />;
  }

  /*
    |--------------------------------------------------------------------------
    | Manager
    |--------------------------------------------------------------------------
    */

  if (hasRole("manager")) {
    return <ManagerDashboard />;
  }

  /*
    |--------------------------------------------------------------------------
    | Employee
    |--------------------------------------------------------------------------
    */

  if (hasRole("employee")) {
    return <EmployeeDashboard />;
  }

  /*
    |--------------------------------------------------------------------------
    | Unknown Role
    |--------------------------------------------------------------------------
    */

  return (
    <div className="p-6">
      <div className="rounded-2xl border border-red-200 bg-red-50 p-6">
        <h2 className="font-semibold text-red-700">Unauthorized</h2>

        <p className="mt-2 text-sm text-red-600">
          Your account does not have a valid HRMS role.
        </p>
      </div>
    </div>
  );
};

export default Dashboard;


// we'll build:

// Department CRUD
// Designation CRUD
// Department → Designation relationship
// Department → Employee relationship
// Foreign keys
// Eloquent relationships
// Repository + Service architecture
// Form Requests
// API Resources
// Search   
// Pagination
// Delete protection
// React dependent dropdown
// Axios services
// Postman testing




