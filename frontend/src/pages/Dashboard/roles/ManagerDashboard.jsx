// import { useAuth } from "../../../context/AuthContext";
import { useAuth } from "../../../hooks/useAuth";
import StatCard from "../../../components/Dashboard/StatCard";
import DashboardHeader from "../../../components/Dashboard/DashboardHeader";
import QuickAction from "../../../components/Dashboard/QuickAction";

const ManagerDashboard = () => {
  const { user, hasPermission } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="mx-auto max-w-7xl">
        <DashboardHeader
          user={user}
          title="Manager Dashboard"
          description="Monitor your team and manage team operations."
        />

        {/* Team Statistics */}

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="My Team"
            value="24"
            description="Team members"
            icon="👥"
          />

          <StatCard
            title="Present Today"
            value="21"
            description="87.5% attendance"
            icon="✅"
          />

          <StatCard
            title="Leave Requests"
            value="4"
            description="Require approval"
            icon="📅"
          />

          <StatCard
            title="Pending Tasks"
            value="12"
            description="Team tasks"
            icon="📋"
          />
        </div>

        {/* Team Actions */}

        <div className="mt-8">
          <h2 className="mb-4 text-xl font-bold text-gray-800">
            Team Management
          </h2>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {hasPermission("employees.view") && (
              <QuickAction
                title="My Team"
                description="View team members"
                icon="👥"
              />
            )}

            {hasPermission("leave.approve") && (
              <QuickAction
                title="Leave Requests"
                description="Approve team leaves"
                icon="📅"
              />
            )}

            <QuickAction
              title="Attendance"
              description="Monitor team attendance"
              icon="⏰"
            />

            {hasPermission("reports.view") && (
              <QuickAction
                title="Team Reports"
                description="View team reports"
                icon="📊"
              />
            )}
          </div>
        </div>

        {/* Team */}

        <div className="mt-8 overflow-hidden rounded-2xl bg-white shadow-sm">
          <div className="border-b p-6">
            <h2 className="text-xl font-bold text-gray-800">Team Members</h2>
          </div>

          <div className="divide-y">
            <TeamMember
              name="Rahul Sharma"
              role="Senior Developer"
              status="Present"
            />

            <TeamMember
              name="Priya Singh"
              role="HR Executive"
              status="Present"
            />

            <TeamMember name="Amit Kumar" role="Developer" status="On Leave" />
          </div>
        </div>
      </div>
    </div>
  );
};

const TeamMember = ({ name, role, status }) => {
  return (
    <div className="flex items-center justify-between p-5">
      <div className="flex items-center gap-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-600">
          {name.charAt(0)}
        </div>

        <div>
          <p className="font-medium text-gray-800">{name}</p>

          <p className="text-sm text-gray-500">{role}</p>
        </div>
      </div>

      <span
        className={`rounded-full px-3 py-1 text-xs font-medium ${
          status === "Present"
            ? "bg-green-100 text-green-700"
            : "bg-orange-100 text-orange-700"
        }`}
      >
        {status}
      </span>
    </div>
  );
};

export default ManagerDashboard;
