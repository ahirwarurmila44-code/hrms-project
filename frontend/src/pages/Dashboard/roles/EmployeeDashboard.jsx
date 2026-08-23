// import { useAuth } from "../../../context/AuthContext";
import { useAuth } from "../../../hooks/useAuth";
import StatCard from "../../../components/Dashboard/StatCard";
import DashboardHeader from "../../../components/Dashboard/DashboardHeader";
import QuickAction from "../../../components/Dashboard/QuickAction";

const EmployeeDashboard = () => {
  const { user, hasPermission } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="mx-auto max-w-7xl">
        <DashboardHeader
          user={user}
          title="Employee Dashboard"
          description="View your attendance, leaves, payroll and profile."
        />

        {/* Personal Stats */}

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Attendance"
            value="94%"
            description="This month"
            icon="⏰"
          />

          <StatCard
            title="Leave Balance"
            value="12"
            description="Days remaining"
            icon="📅"
          />

          <StatCard
            title="Working Days"
            value="22"
            description="This month"
            icon="💼"
          />

          <StatCard
            title="Payroll"
            value="₹48,500"
            description="Current salary"
            icon="💰"
          />
        </div>

        {/* Quick Actions */}

        <div className="mt-8">
          <h2 className="mb-4 text-xl font-bold text-gray-800">
            Quick Actions
          </h2>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {hasPermission("leave.apply") && (
              <QuickAction
                title="Apply Leave"
                description="Submit a leave request"
                icon="📅"
              />
            )}

            <QuickAction
              title="Attendance"
              description="View attendance"
              icon="⏰"
            />

            {hasPermission("payroll.view") && (
              <QuickAction
                title="Payroll"
                description="View salary details"
                icon="💰"
              />
            )}

            <QuickAction
              title="My Profile"
              description="View your profile"
              icon="👤"
            />
          </div>
        </div>

        {/* Leave Information */}

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="mb-5 text-xl font-bold text-gray-800">
              Leave Balance
            </h2>

            <Leave name="Casual Leave" value="6 days" />

            <Leave name="Sick Leave" value="4 days" />

            <Leave name="Earned Leave" value="2 days" />
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="mb-5 text-xl font-bold text-gray-800">
              Recent Activity
            </h2>

            <Activity text="Attendance marked" time="Today, 9:12 AM" />

            <Activity text="Leave request approved" time="Yesterday" />

            <Activity text="Payslip generated" time="3 days ago" />
          </div>
        </div>
      </div>
    </div>
  );
};

const Leave = ({ name, value }) => (
  <div className="mb-4 flex items-center justify-between rounded-xl bg-gray-50 p-4 last:mb-0">
    <span className="text-sm text-gray-600">{name}</span>

    <span className="font-semibold text-gray-800">{value}</span>
  </div>
);

const Activity = ({ text, time }) => (
  <div className="mb-4 border-b pb-4 last:mb-0 last:border-0">
    <p className="text-sm font-medium text-gray-700">{text}</p>

    <p className="mt-1 text-xs text-gray-400">{time}</p>
  </div>
);

export default EmployeeDashboard;
