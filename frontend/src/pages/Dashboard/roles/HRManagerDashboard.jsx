// import { useAuth } from "../../../context/AuthContext";
import { useAuth } from "../../../hooks/useAuth";
import StatCard from "../../../components/Dashboard/StatCard";
import DashboardHeader from "../../../components/Dashboard/DashboardHeader";
import QuickAction from "../../../components/Dashboard/QuickAction";

const HRManagerDashboard = () => {
  const { user, hasPermission } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="mx-auto max-w-7xl">
        <DashboardHeader
          user={user}
          title="HR Manager Dashboard"
          description="Manage employees, leave, attendance and HR operations."
        />

        {/* Stats */}

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Employees"
            value="1,248"
            description="Active employees"
            icon="👥"
          />

          <StatCard
            title="New Joiners"
            value="18"
            description="This month"
            icon="🎉"
          />

          <StatCard
            title="Pending Leaves"
            value="32"
            description="Awaiting approval"
            icon="📅"
          />

          <StatCard
            title="Attendance"
            value="94%"
            description="Today's attendance"
            icon="⏰"
          />
        </div>

        {/* HR Actions */}

        <div className="mt-8">
          <h2 className="mb-4 text-xl font-bold text-gray-800">
            HR Management
          </h2>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {hasPermission("employees.view") && (
              <QuickAction
                title="Employees"
                description="View employees"
                icon="👥"
              />
            )}

            {hasPermission("employees.create") && (
              <QuickAction
                title="Add Employee"
                description="Create employee"
                icon="➕"
              />
            )}

            {hasPermission("leave.approve") && (
              <QuickAction
                title="Leave Approvals"
                description="Approve employee leaves"
                icon="📅"
              />
            )}

            {hasPermission("reports.view") && (
              <QuickAction title="Reports" description="HR reports" icon="📊" />
            )}
          </div>
        </div>

        {/* Employee Overview */}

        <div className="mt-8 rounded-2xl bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-xl font-bold text-gray-800">
            Employee Overview
          </h2>

          <div className="grid gap-4 md:grid-cols-3">
            <Overview label="Permanent" value="1,020" />

            <Overview label="Contract" value="180" />

            <Overview label="Interns" value="48" />
          </div>
        </div>
      </div>
    </div>
  );
};

const Overview = ({ label, value }) => (
  <div className="rounded-xl bg-gray-50 p-5">
    <p className="text-sm text-gray-500">{label}</p>

    <p className="mt-2 text-2xl font-bold text-gray-800">{value}</p>
  </div>
);

export default HRManagerDashboard;
