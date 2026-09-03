import { useEffect, useState } from "react";

import {
  Users,
  Building2,
  CalendarDays,
  Wallet,
  UserCheck,
  UserX,
  ShieldCheck,
  Activity as ActivityIcon,
  ArrowUpRight,
  ArrowRight,
  RefreshCw,
  UserPlus,
  FileText,
  Settings,
} from "lucide-react";

import Topbar from "../../../components/Layout/Topbar";
import dashboardService from "../../../services/dashboardService";

const SuperAdminDashboard = () => {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchDashboard = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await dashboardService.superAdmin();

      const data =
        response?.data?.data ||
        response?.data ||
        response;

      setDashboard(data);
    } catch (error) {
      console.error(
        "Failed to load Super Admin dashboard:",
        error
      );

      setError(
        error?.response?.data?.message ||
          "Failed to load dashboard data."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  /*
  |--------------------------------------------------------------------------
  | Loading
  |--------------------------------------------------------------------------
  */

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Topbar />

        <main className="p-4 sm:p-6 lg:p-8">
          <div className="mx-auto max-w-7xl space-y-6">

            {/* Header Skeleton */}
            <div className="animate-pulse rounded-3xl bg-white p-6 shadow-sm">
              <div className="h-4 w-32 rounded bg-slate-200" />
              <div className="mt-3 h-8 w-72 rounded bg-slate-200" />
              <div className="mt-3 h-4 w-96 max-w-full rounded bg-slate-200" />
            </div>

            {/* Cards Skeleton */}
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {[1, 2, 3, 4].map((item) => (
                <div
                  key={item}
                  className="animate-pulse rounded-2xl bg-white p-6 shadow-sm"
                >
                  <div className="flex justify-between">
                    <div>
                      <div className="h-4 w-24 rounded bg-slate-200" />
                      <div className="mt-4 h-8 w-20 rounded bg-slate-200" />
                    </div>

                    <div className="h-12 w-12 rounded-xl bg-slate-200" />
                  </div>

                  <div className="mt-5 h-3 w-32 rounded bg-slate-200" />
                </div>
              ))}
            </div>

            {/* Activity Skeleton */}
            <div className="animate-pulse rounded-2xl bg-white p-6 shadow-sm">
              <div className="h-6 w-56 rounded bg-slate-200" />

              <div className="mt-6 space-y-5">
                {[1, 2, 3, 4].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-4"
                  >
                    <div className="h-10 w-10 rounded-full bg-slate-200" />
                    <div className="flex-1">
                      <div className="h-3 w-3/4 rounded bg-slate-200" />
                      <div className="mt-2 h-3 w-24 rounded bg-slate-200" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </main>
      </div>
    );
  }

  /*
  |--------------------------------------------------------------------------
  | Error
  |--------------------------------------------------------------------------
  */

  if (error) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Topbar />

        <main className="p-4 sm:p-6 lg:p-8">
          <div className="mx-auto max-w-7xl">

            <div className="rounded-3xl border border-red-200 bg-white p-8 shadow-sm">

              <div className="flex flex-col items-center text-center">

                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-100">
                  <ActivityIcon className="h-8 w-8 text-red-600" />
                </div>

                <h2 className="mt-5 text-xl font-bold text-slate-800">
                  Dashboard Error
                </h2>

                <p className="mt-2 max-w-md text-sm text-slate-500">
                  {error}
                </p>

                <button
                  onClick={fetchDashboard}
                  className="mt-6 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-slate-800"
                >
                  <RefreshCw className="h-4 w-4" />
                  Try Again
                </button>

              </div>

            </div>

          </div>
        </main>
      </div>
    );
  }

  /*
  |--------------------------------------------------------------------------
  | Dashboard Data
  |--------------------------------------------------------------------------
  */

  const statistics = dashboard?.statistics || {};

  const employees = statistics?.employees || {};
  const departments = statistics?.departments || {};
  const pendingLeaves = statistics?.pending_leaves || {};
  const payroll = statistics?.payroll || {};

  const users = statistics?.users || {};
  const roles = statistics?.roles || {};

  const recentActivity =
    dashboard?.recent_activity || [];

  /*
  |--------------------------------------------------------------------------
  | Render
  |--------------------------------------------------------------------------
  */

  return (
    <div className="min-h-screen bg-slate-50">

      <Topbar />

      <main className="p-4 sm:p-6 lg:p-8">

        <div className="mx-auto max-w-7xl space-y-8">

         
          {/* =====================================================
              ORGANIZATION STATISTICS
          ===================================================== */}

          <section>

            {/* <SectionHeader
              title="Organization Overview"
              description="Key metrics across your organization"
            /> */}

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

              <DashboardCard
                title="Total Employees"
                value={employees.total ?? 0}
                description={
                  employees.monthly_change
                    ? `+${employees.monthly_change} this month`
                    : "Current employees"
                }
                icon={Users}
                iconClass="bg-blue-50 text-blue-600"
                to="/employees"
              />

              <DashboardCard
                title="Departments"
                value={departments.total ?? 0}
                description={
                  departments.description ||
                  "Across the organization"
                }
                icon={Building2}
                iconClass="bg-violet-50 text-violet-600"
                to="/departments"
              />

              <DashboardCard
                title="Pending Leaves"
                value={pendingLeaves.total ?? 0}
                description={
                  pendingLeaves.description ||
                  "Require approval"
                }
                icon={CalendarDays}
                iconClass="bg-amber-50 text-amber-600"
                to="/leaves/pending"
              />

              <DashboardCard
                title="Payroll"
                value={
                  payroll.formatted ||
                  payroll.amount ||
                  "₹0"
                }
                description={
                  payroll.description ||
                  "Current month"
                }
                icon={Wallet}
                iconClass="bg-emerald-50 text-emerald-600"
                to="/payroll"
              />

            </div>

          </section>

          {/* =====================================================
              USER MANAGEMENT
          ===================================================== */}

          <section>

            {/* <SectionHeader
              title="User Management"
              description="Manage system users and access control"
            /> */}

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

              <DashboardCard
                title="Total Users"
                value={users.total ?? 0}
                description="Registered system users"
                icon={Users}
                iconClass="bg-indigo-50 text-indigo-600"
                to="/users"
              />

              <DashboardCard
                title="Active Users"
                value={users.active ?? 0}
                description="Currently active users"
                icon={UserCheck}
                iconClass="bg-emerald-50 text-emerald-600"
                to="/users?status=active"
              />

              <DashboardCard
                title="Inactive Users"
                value={users.inactive ?? 0}
                description="Currently inactive users"
                icon={UserX}
                iconClass="bg-red-50 text-red-600"
                to="/users?status=inactive"
              />

              <DashboardCard
                title="System Roles"
                value={roles.total ?? 0}
                description="Roles configured in system"
                icon={ShieldCheck}
                iconClass="bg-purple-50 text-purple-600"
                to="/roles"
              />

            </div>

          </section>

          {/* =====================================================
              QUICK ACTIONS
          ===================================================== */}

          <section>

            <SectionHeader
              title="Quick Actions"
              // description="Frequently used administration tools"
            />

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

              <QuickActionCard
                title="Add Employee"
                description="Create a new employee"
                icon={UserPlus}
                to="/employees/create"
              />

              <QuickActionCard
                title="Manage Leaves"
                description="Review pending requests"
                icon={CalendarDays}
                to="/leaves/pending"
              />

              <QuickActionCard
                title="Payroll"
                description="Manage employee payroll"
                icon={Wallet}
                to="/payroll"
              />

              <QuickActionCard
                title="System Settings"
                description="Manage system configuration"
                icon={Settings}
                to="/settings"
              />

            </div>

          </section>

          {/* =====================================================
              RECENT ACTIVITY
          ===================================================== */}

          <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">

            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

              <div>

                <div className="flex items-center gap-3">

                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100">
                    <ActivityIcon className="h-5 w-5 text-slate-700" />
                  </div>

                  <div>
                    <h2 className="text-lg font-bold text-slate-800">
                      Recent System Activity
                    </h2>

                    <p className="mt-0.5 text-sm text-slate-500">
                      Latest activity across the HRMS
                    </p>
                  </div>

                </div>

              </div>

              <button className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition hover:text-slate-900">
                View all
                <ArrowRight className="h-4 w-4" />
              </button>

            </div>

            {recentActivity.length > 0 ? (

              <div className="mt-7 divide-y divide-slate-100">

                {recentActivity.map((activity, index) => (

                  <Activity
                    key={activity.id ?? index}
                    text={activity.text}
                    time={activity.time}
                    index={index}
                  />

                ))}

              </div>

            ) : (

              <div className="flex min-h-[180px] flex-col items-center justify-center text-center">

                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-100">
                  <FileText className="h-6 w-6 text-slate-400" />
                </div>

                <p className="mt-4 text-sm font-medium text-slate-600">
                  No recent activity
                </p>

                <p className="mt-1 text-xs text-slate-400">
                  System activity will appear here.
                </p>

              </div>

            )}

          </section>

        </div>

      </main>

    </div>
  );
};


/*
|--------------------------------------------------------------------------
| Section Header
|--------------------------------------------------------------------------
*/

const SectionHeader = ({
  title,
  description,
}) => {
  return (
    <div className="mb-5 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">

      <div>
        <h2 className="text-xl font-bold tracking-tight text-slate-800">
          {title}
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          {description}
        </p>
      </div>

    </div>
  );
};


/*
|--------------------------------------------------------------------------
| Dashboard Card
|--------------------------------------------------------------------------
*/

const DashboardCard = ({
  title,
  value,
  description,
  icon: Icon,
  iconClass,
  to,
}) => {
  return (
    <a
      href={to}
      className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-lg"
    >

      <div className="flex items-start justify-between">

        <div className="min-w-0">

          <p className="text-sm font-medium text-slate-500">
            {title}
          </p>

          <p className="mt-3 truncate text-3xl font-bold tracking-tight text-slate-800">
            {value}
          </p>

        </div>

        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${iconClass} transition duration-300 group-hover:scale-110`}
        >
          <Icon className="h-6 w-6" />
        </div>

      </div>

      <div className="mt-5 flex items-center justify-between gap-3">

        <p className="truncate text-xs text-slate-500">
          {description}
        </p>

        <ArrowUpRight
          className="h-4 w-4 shrink-0 text-slate-300 transition group-hover:text-slate-600"
        />

      </div>

      {/* Bottom accent */}
      <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-slate-900 transition-all duration-300 group-hover:w-full" />

    </a>
  );
};


/*
|--------------------------------------------------------------------------
| Quick Action Card
|--------------------------------------------------------------------------
*/

const QuickActionCard = ({
  title,
  description,
  icon: Icon,
  to,
}) => {
  return (
    <a
      href={to}
      className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md"
    >

      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-700 transition group-hover:bg-slate-900 group-hover:text-white">
        <Icon className="h-5 w-5" />
      </div>

      <div className="min-w-0 flex-1">

        <h3 className="text-sm font-semibold text-slate-800">
          {title}
        </h3>

        <p className="mt-0.5 truncate text-xs text-slate-500">
          {description}
        </p>

      </div>

      <ArrowRight className="h-4 w-4 text-slate-300 transition group-hover:translate-x-1 group-hover:text-slate-600" />

    </a>
  );
};


/*
|--------------------------------------------------------------------------
| Activity
|--------------------------------------------------------------------------
*/

const Activity = ({
  text,
  time,
  index,
}) => {
  return (
    <div className="group flex items-start gap-4 py-4 first:pt-0 last:pb-0">

      <div className="relative">

        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition group-hover:bg-slate-900 group-hover:text-white">

          <ActivityIcon className="h-4 w-4" />

        </div>

        {index !== 0 && (
          <div className="absolute left-1/2 top-0 -z-10 h-full w-px -translate-x-1/2 bg-slate-100" />
        )}

      </div>

      <div className="min-w-0 flex-1">

        <p className="text-sm font-medium leading-6 text-slate-700">
          {text || "System activity recorded"}
        </p>

        <p className="mt-1 text-xs text-slate-400">
          {time || "Recently"}
        </p>

      </div>

    </div>
  );
};

export default SuperAdminDashboard;
