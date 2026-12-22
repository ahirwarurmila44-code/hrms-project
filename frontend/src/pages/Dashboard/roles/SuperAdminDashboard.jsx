import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  Users,
  Building2,
  CalendarDays,
  Wallet,
  UserCheck,
  UserX,
  ShieldCheck,
  Activity as ActivityIcon,
  ArrowRight,
  RefreshCw,
  UserPlus,
  FileText,
  Settings,
  TrendingUp,
  ChevronRight,
} from "lucide-react";

import Topbar from "../../../components/Layout/Topbar";
import Card, {
  CardHeader,
  CardBody,
  CardFooter,
} from "../../../components/Common/Card";
import StatCard from "../../../components/Common/StatCard";
import dashboardService from "../../../services/dashboardService";

const SuperAdminDashboard = () => {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  /*
  |--------------------------------------------------------------------------
  | Fetch Dashboard
  |--------------------------------------------------------------------------
  */

  const fetchDashboard = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await dashboardService.superAdmin();

      const data = response?.data?.data || response?.data || response;

      setDashboard(data);
    } catch (error) {
      console.error("Failed to load Super Admin dashboard:", error);

      setError(
        error?.response?.data?.message || "Failed to load dashboard data.",
      );
    } finally {
      setLoading(false);
    }
  };

  /*
  |--------------------------------------------------------------------------
  | Initial Load
  |--------------------------------------------------------------------------
  */

  useEffect(() => {
    fetchDashboard();
  }, []);

  /*
  |--------------------------------------------------------------------------
  | Loading State
  |--------------------------------------------------------------------------
  */

  if (loading) {
    return <DashboardSkeleton />;
  }

  /*
  |--------------------------------------------------------------------------
  | Error State
  |--------------------------------------------------------------------------
  */

  if (error) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Topbar />

        <main className="p-4 sm:p-6 lg:p-8">
          <div className="mx-auto max-w-[1500px]">
            <Card
              padding="none"
              className="flex min-h-[500px] items-center justify-center"
            >
              <div className="max-w-md px-6 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50">
                  <ActivityIcon className="h-8 w-8 text-red-500" />
                </div>

                <h2 className="mt-5 text-xl font-bold text-slate-900">
                  Unable to load dashboard
                </h2>

                <p className="mt-2 text-sm leading-6 text-slate-500">{error}</p>

                <button
                  type="button"
                  onClick={fetchDashboard}
                  className="
                    mt-6
                    inline-flex
                    items-center
                    gap-2
                    rounded-xl
                    bg-slate-900
                    px-5
                    py-2.5
                    text-sm
                    font-semibold
                    text-white
                    shadow-sm
                    transition
                    hover:bg-slate-800
                    focus:outline-none
                    focus:ring-2
                    focus:ring-slate-400
                    focus:ring-offset-2
                  "
                >
                  <RefreshCw className="h-4 w-4" />
                  Try Again
                </button>
              </div>
            </Card>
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

  const recentActivity = dashboard?.recent_activity || [];

  /*
  |--------------------------------------------------------------------------
  | Employee Monthly Change
  |--------------------------------------------------------------------------
  */

  const employeeMonthlyChange =
    employees.monthly_change !== undefined && employees.monthly_change !== null
      ? Number(employees.monthly_change)
      : null;

  const employeeTrend =
    employeeMonthlyChange !== null
      ? `${employeeMonthlyChange >= 0 ? "+" : ""}${employeeMonthlyChange}`
      : null;

  const employeeDescription =
    employeeMonthlyChange !== null
      ? `${
          employeeMonthlyChange >= 0 ? "+" : ""
        }${employeeMonthlyChange} this month`
      : "Current employees";

  /*
  |--------------------------------------------------------------------------
  | Render
  |--------------------------------------------------------------------------
  */

  return (
    <div
      className="
        relative
        min-h-screen
        overflow-hidden
        bg-gradient-to-br
        from-slate-50
        via-blue-50/20
        to-violet-50/20
      "
    >
      <Topbar />

      {/* Background Decorations */}

      {/* <div
        className="
          pointer-events-none
          absolute
          -left-32
          top-20
          h-96
          w-96
          rounded-full
          bg-blue-200/20
          blur-3xl
        "
      /> */}

      <div
        className="
          pointer-events-none
          absolute
          -right-32
          top-96
          h-96
          w-96
          rounded-full
          bg-violet-200/20
          blur-3xl
        "
      />

      <main className="relative p-4 sm:p-6 lg:p-8">
        <div className="mx-auto max-w-[1500px] space-y-8">
          {/* =====================================================
              PAGE HEADER
          ===================================================== */}
{/* 
          <section>
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <div className="mb-2 flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />

                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                    System Overview
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={fetchDashboard}
                className="
                  inline-flex
                  w-fit
                  items-center
                  gap-2
                  rounded-xl
                  border
                  border-slate-200
                  bg-white/80
                  px-4
                  py-2.5
                  text-sm
                  font-semibold
                  text-slate-700
                  shadow-sm
                  backdrop-blur
                  transition
                  hover:border-slate-300
                  hover:bg-white
                  hover:text-slate-950
                "
              >
                <RefreshCw className="h-4 w-4" />
                Refresh
              </button>
            </div>
          </section> */}

          {/* =====================================================
              ORGANIZATION OVERVIEW
          ===================================================== */}

          <section>
            {/* <SectionTitle
              title="Organization Overview"
              description="Key workforce metrics across your organization"
            /> */}

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <StatCard
                title="Total Employees"
                value={employees.total ?? 0}
                description={employeeDescription}
                icon={Users}
                theme="blue"
                trend={employeeTrend}
                trendType="positive"
                to="/employees"
              />

              <StatCard
                title="Departments"
                value={departments.total ?? 0}
                description={
                  departments.description || "Across the organization"
                }
                icon={Building2}
                theme="violet"
                to="/departments"
              />

              <StatCard
                title="Pending Leaves"
                value={pendingLeaves.total ?? 0}
                description={pendingLeaves.description || "Require approval"}
                icon={CalendarDays}
                theme="amber"
                trend={
                  pendingLeaves.total > 0 ? "Action required" : "All clear"
                }
                trendType={pendingLeaves.total > 0 ? "warning" : "positive"}
                to="/leaves/pending"
              />

              <StatCard
                title="Payroll"
                value={payroll.formatted || payroll.amount || "₹0"}
                description={payroll.description || "Current month"}
                icon={Wallet}
                theme="emerald"
                to="/payroll"
              />
            </div>
          </section>

          {/* =====================================================
              ACCESS & USER MANAGEMENT
          ===================================================== */}

          <section>
            {/* <SectionTitle
              title="Access & User Management"
              description="Monitor users, account status and system roles"
            /> */}

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <StatCard
                title="Total Users"
                value={users.total ?? 0}
                description="Registered system users"
                icon={Users}
                theme="indigo"
                to="/users"
              />

              <StatCard
                title="Active Users"
                value={users.active ?? 0}
                description="Currently active accounts"
                icon={UserCheck}
                theme="emerald"
                trend="Active"
                trendType="positive"
                to="/users?status=active"
              />

              <StatCard
                title="Inactive Users"
                value={users.inactive ?? 0}
                description="Currently inactive accounts"
                icon={UserX}
                theme="rose"
                to="/users?status=inactive"
              />

              <StatCard
                title="System Roles"
                value={roles.total ?? 0}
                description="Roles configured in system"
                icon={ShieldCheck}
                theme="violet"
                to="/roles"
              />
            </div>
          </section>

          {/* =====================================================
              QUICK ACTIONS
          ===================================================== */}

          <section>
            {/* <SectionTitle
              title="Quick Actions"
              description="Frequently used HRMS operations"
            /> */}

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <QuickActionCard
                title="Add Employee"
                description="Create a new employee profile"
                icon={UserPlus}
                iconWrapper="bg-blue-50 text-blue-600"
                to="/employees/create"
              />

              <QuickActionCard
                title="Manage Leaves"
                description="Review pending leave requests"
                icon={CalendarDays}
                iconWrapper="bg-amber-50 text-amber-600"
                to="/leaves/pending"
              />

              <QuickActionCard
                title="Payroll"
                description="Manage employee payroll"
                icon={Wallet}
                iconWrapper="bg-emerald-50 text-emerald-600"
                to="/payroll"
              />

              <QuickActionCard
                title="System Settings"
                description="Configure HRMS settings"
                icon={Settings}
                iconWrapper="bg-slate-100 text-slate-700"
                to="/settings"
              />
            </div>
          </section>

          <section className="">
            {/* =================================================
                RECENT ACTIVITY
            ================================================= */}

            <Card padding="none" variant="glass" className="xl:col-span-2">
              <div className="border-b border-slate-100/80 px-6 py-5 sm:px-7">
                <CardHeader
                  title="Recent Activity"
                  description="Latest events across your HRMS"
                  icon={ActivityIcon}
                  action={
                    <Link
                      to="/activity"
                      className="
                        hidden
                        items-center
                        gap-1
                        text-sm
                        font-semibold
                        text-slate-500
                        transition
                        hover:text-slate-900
                        sm:flex
                      "
                    >
                      View all
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  }
                />
              </div>

              {recentActivity.length > 0 ? (
                <div className="divide-y divide-slate-100/80">
                  {recentActivity.slice(0, 6).map((activity, index) => (
                    <ActivityItem
                      key={activity.id ?? index}
                      text={activity.text}
                      time={activity.time}
                      index={index}
                      total={Math.min(recentActivity.length, 6)}
                    />
                  ))}
                </div>
              ) : (
                <EmptyActivity />
              )}
            </Card>
          </section>
        </div>
      </main>
    </div>
  );
};

/*
|--------------------------------------------------------------------------
| Section Title
|--------------------------------------------------------------------------
*/

const SectionTitle = ({ title, description }) => {
  return (
    <div className="mb-4">
      <h2 className="text-lg font-bold tracking-tight text-slate-900">
        {title}
      </h2>

      {description && (
        <p className="mt-1 text-sm text-slate-500">{description}</p>
      )}
    </div>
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
  iconWrapper,
  to,
}) => {
  return (
    <Card
      variant="glass"
      padding="none"
      hover
      clickable
      to={to}
      className="
        flex
        items-center
        gap-4
        p-4
        hover:-translate-y-0.5
        hover:shadow-lg
      "
    >
      {/* Icon */}

      <div
        className={`
          flex
          h-11
          w-11
          shrink-0
          items-center
          justify-center
          rounded-xl
          ${iconWrapper}
          ring-1
          ring-inset
          ring-white/60
          transition-all
          duration-300
          group-hover:scale-105
        `}
      >
        <Icon className="h-5 w-5" />
      </div>

      {/* Content */}

      <div className="min-w-0 flex-1">
        <h3 className="text-sm font-semibold text-slate-900">{title}</h3>

        <p className="mt-1 truncate text-xs text-slate-500">{description}</p>
      </div>

      {/* Arrow */}

      <ArrowRight
        className="
          h-4
          w-4
          shrink-0
          text-slate-300
          transition-all
          duration-300
          group-hover:translate-x-1
          group-hover:text-slate-700
        "
      />
    </Card>
  );
};

/*
|--------------------------------------------------------------------------
| Activity Item
|--------------------------------------------------------------------------
*/

const ActivityItem = ({ text, time, index, total }) => {
  return (
    <div
      className="
        group
        flex
        gap-4
        px-6
        py-4
        transition
        hover:bg-white/50
        sm:px-7
      "
    >
      <div className="relative flex flex-col items-center">
        <div
          className="
            flex
            h-9
            w-9
            shrink-0
            items-center
            justify-center
            rounded-full
            bg-slate-100
            text-slate-600
            transition
            group-hover:bg-slate-900
            group-hover:text-white
          "
        >
          <ActivityIcon className="h-4 w-4" />
        </div>

        {index < total - 1 && (
          <div
            className="
              absolute
              top-10
              h-full
              w-px
              bg-slate-100
            "
          />
        )}
      </div>

      <div className="min-w-0 flex-1 pt-0.5">
        <p className="text-sm font-medium leading-5 text-slate-700">
          {text || "System activity recorded"}
        </p>

        <p className="mt-1 text-xs text-slate-400">{time || "Recently"}</p>
      </div>

      <ChevronRight
        className="
          mt-2
          hidden
          h-4
          w-4
          text-slate-300
          transition
          group-hover:text-slate-600
          sm:block
        "
      />
    </div>
  );
};

/*
|--------------------------------------------------------------------------
| Summary Row
|--------------------------------------------------------------------------
*/

const SummaryRow = ({ label, value, icon: Icon }) => {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div
          className="
            flex
            h-9
            w-9
            items-center
            justify-center
            rounded-lg
            bg-slate-50/80
          "
        >
          <Icon className="h-4 w-4 text-slate-500" />
        </div>

        <span className="text-sm font-medium text-slate-600">{label}</span>
      </div>

      <span className="text-sm font-bold text-slate-900">{value}</span>
    </div>
  );
};

/*
|--------------------------------------------------------------------------
| Empty Activity
|--------------------------------------------------------------------------
*/

const EmptyActivity = () => {
  return (
    <div
      className="
        flex
        min-h-[300px]
        flex-col
        items-center
        justify-center
        px-6
        text-center
      "
    >
      <div
        className="
          flex
          h-14
          w-14
          items-center
          justify-center
          rounded-2xl
          bg-slate-100
        "
      >
        <FileText className="h-6 w-6 text-slate-400" />
      </div>

      <p className="mt-4 text-sm font-semibold text-slate-700">
        No recent activity
      </p>

      <p className="mt-1 max-w-xs text-xs leading-5 text-slate-400">
        System activity such as employee creation, leave requests and payroll
        updates will appear here.
      </p>
    </div>
  );
};

/*
|--------------------------------------------------------------------------
| Dashboard Skeleton
|--------------------------------------------------------------------------
*/

const DashboardSkeleton = () => {
  return (
    <div className="min-h-screen bg-slate-50">
      <Topbar />

      <main className="p-4 sm:p-6 lg:p-8">
        <div className="mx-auto max-w-[1500px] space-y-8">
          {/* Header */}

          <div className="animate-pulse">
            <div className="h-3 w-28 rounded bg-slate-200" />

            <div className="mt-3 h-8 w-80 max-w-full rounded-lg bg-slate-200" />

            <div className="mt-3 h-4 w-[500px] max-w-full rounded bg-slate-200" />
          </div>

          {/* Organization Cards */}

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {[1, 2, 3, 4].map((item) => (
              <SkeletonCard key={item} />
            ))}
          </div>

          {/* User Cards */}

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {[1, 2, 3, 4].map((item) => (
              <SkeletonCard key={item} />
            ))}
          </div>

          {/* Quick Actions */}

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="
                  h-20
                  animate-pulse
                  rounded-2xl
                  border
                  border-slate-200
                  bg-white
                "
              />
            ))}
          </div>

          {/* Bottom */}

          <div className="grid gap-6 xl:grid-cols-3">
            <div
              className="
                h-[420px]
                animate-pulse
                rounded-3xl
                bg-white
                xl:col-span-2
              "
            />

            <div
              className="
                h-[420px]
                animate-pulse
                rounded-3xl
                bg-white
              "
            />
          </div>
        </div>
      </main>
    </div>
  );
};

/*
|--------------------------------------------------------------------------
| Skeleton Card
|--------------------------------------------------------------------------
*/

const SkeletonCard = () => {
  return (
    <div
      className="
        animate-pulse
        rounded-2xl
        border
        border-slate-200
        bg-white
        p-5
      "
    >
      <div className="flex justify-between">
        <div>
          <div className="h-4 w-28 rounded bg-slate-200" />

          <div className="mt-4 h-9 w-20 rounded bg-slate-200" />
        </div>

        <div className="h-11 w-11 rounded-xl bg-slate-200" />
      </div>

      <div className="mt-6 h-3 w-36 rounded bg-slate-200" />
    </div>
  );
};

export default SuperAdminDashboard;
