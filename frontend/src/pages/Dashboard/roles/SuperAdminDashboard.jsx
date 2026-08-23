import { useAuth } from "../../../hooks/useAuth";

import StatCard from "../../../components/Dashboard/StatCard";
import QuickAction from "../../../components/Dashboard/QuickAction";

const SuperAdminDashboard = () => {
  const { hasPermission } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="mx-auto max-w-7xl">
        {/* Header */}

        {/* <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">
            Super Admin Dashboard
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Complete HRMS system overview and administration.
          </p>
        </div> */}

        {/* ==========================================
                    STATISTICS
                ========================================== */}

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Total Employees"
            value="1,248"
            description="+12 this month"
            icon="👥"
          />

          <StatCard
            title="Departments"
            value="18"
            description="Across the organization"
            icon="🏢"
          />

          <StatCard
            title="Pending Leaves"
            value="32"
            description="Require approval"
            icon="📅"
          />

          <StatCard
            title="Payroll"
            value="₹24.8L"
            description="Current month"
            icon="💰"
          />
        </div>

        {/* ==========================================
                    MANAGEMENT
                ========================================== */}

        <div className="mt-8">
          <h2 className="mb-4 text-xl font-bold text-gray-800">
            System Management
          </h2>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {hasPermission("employees.view") && (
              <QuickAction
                title="Employees"
                description="Manage employees"
                icon="👥"
              />
            )}

            <QuickAction
              title="Roles"
              description="Manage system roles"
              icon="🛡️"
            />

            <QuickAction
              title="Permissions"
              description="Manage permissions"
              icon="🔐"
            />

            <QuickAction
              title="Reports"
              description="View system reports"
              icon="📊"
            />
          </div>
        </div>

        {/* ==========================================
                    RECENT ACTIVITY
                ========================================== */}

        <div className="mt-8 rounded-2xl bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-xl font-bold text-gray-800">
            Recent System Activity
          </h2>

          <div className="space-y-4">
            <Activity text="New employee registered" time="10 minutes ago" />

            <Activity text="Payroll processed" time="1 hour ago" />

            <Activity text="New role created" time="3 hours ago" />

            <Activity text="Employee profile updated" time="5 hours ago" />
          </div>
        </div>
      </div>
    </div>
  );
};

const Activity = ({ text, time }) => {
  return (
    <div className="flex items-center justify-between border-b pb-3 last:border-0">
      <p className="text-sm text-gray-700">{text}</p>

      <span className="text-xs text-gray-400">{time}</span>
    </div>
  );
};

export default SuperAdminDashboard;
