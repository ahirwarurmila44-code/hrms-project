import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
    Users,
    UserPlus,
    CalendarDays,
    Building2,
    Clock3,
    UserCheck,
    ArrowRight,
    FileText,
    UserCircle,
    BriefcaseBusiness,
} from "lucide-react";

import dashboardService from "../../services/dashboardService";

const HRDashboard = () => {
    const [dashboard, setDashboard] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetchDashboard();
    }, []);

    const fetchDashboard = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await dashboardService.getDashboard();

            setDashboard(response.data);
        } catch (err) {
            console.error("HR dashboard error:", err);

            setError(
                err?.response?.data?.message ||
                    "Unable to load HR dashboard."
            );
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return <DashboardSkeleton />;
    }

    if (error) {
        return (
            <div className="p-6">
                <div className="rounded-xl border border-red-200 bg-red-50 p-5">
                    <h2 className="font-semibold text-red-700">
                        Dashboard Error
                    </h2>

                    <p className="mt-1 text-sm text-red-600">
                        {error}
                    </p>

                    <button
                        type="button"
                        onClick={fetchDashboard}
                        className="mt-4 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
                    >
                        Try Again
                    </button>
                </div>
            </div>
        );
    }

    if (!dashboard) {
        return (
            <div className="p-6">
                No dashboard data available.
            </div>
        );
    }

    const stats = dashboard.stats || {};

    return (
        <div className="min-h-full bg-gray-50 p-4 sm:p-6">

            {/* Header */}
            <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

                <div>
                    <p className="text-sm font-medium text-gray-500">
                        Human Resources
                    </p>

                    <h1 className="mt-1 text-2xl font-bold text-gray-900">
                        HR Dashboard
                    </h1>

                    <p className="mt-1 text-sm text-gray-500">
                        Manage employees, attendance, leave and HR operations.
                    </p>
                </div>

                <Link
                    to="/employees/create"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-gray-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-gray-800"
                >
                    <UserPlus size={18} />
                    Add Employee
                </Link>

            </div>

            {/* Stats */}
            <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">

                <StatCard
                    title="Active Employees"
                    value={stats.active_employees ?? 0}
                    subtitle="Currently active"
                    icon={<Users size={21} />}
                />

                <StatCard
                    title="New Employees"
                    value={stats.new_employees ?? 0}
                    subtitle="This month"
                    icon={<UserPlus size={21} />}
                />

                <StatCard
                    title="On Leave Today"
                    value={stats.on_leave_today ?? 0}
                    subtitle="Approved leave"
                    icon={<CalendarDays size={21} />}
                />

                <StatCard
                    title="Pending Leaves"
                    value={stats.pending_leaves ?? 0}
                    subtitle="Needs review"
                    icon={<Clock3 size={21} />}
                />

                <StatCard
                    title="Departments"
                    value={stats.departments ?? 0}
                    subtitle="Active departments"
                    icon={<Building2 size={21} />}
                />

            </div>

            {/* Main Section */}
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">

                {/* Employee Overview */}
                <div className="xl:col-span-2 rounded-2xl border border-gray-200 bg-white shadow-sm">

                    <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">

                        <div>
                            <h2 className="font-semibold text-gray-900">
                                Employee Management
                            </h2>

                            <p className="mt-1 text-xs text-gray-500">
                                Frequently used employee operations
                            </p>
                        </div>

                        <Link
                            to="/employees"
                            className="text-sm font-medium text-blue-600 hover:text-blue-700"
                        >
                            View Employees
                        </Link>

                    </div>

                    <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2">

                        <ManagementCard
                            to="/employees"
                            icon={<Users size={22} />}
                            title="Employee Directory"
                            description="View, search and manage employee records."
                        />

                        <ManagementCard
                            to="/employees/create"
                            icon={<UserPlus size={22} />}
                            title="Add Employee"
                            description="Create a new employee profile."
                        />

                        <ManagementCard
                            to="/departments"
                            icon={<Building2 size={22} />}
                            title="Departments"
                            description="Manage departments and organizational structure."
                        />

                        <ManagementCard
                            to="/attendance"
                            icon={<UserCheck size={22} />}
                            title="Attendance"
                            description="Monitor employee attendance and records."
                        />

                    </div>

                </div>

                {/* Quick Actions */}
                <div className="rounded-2xl border border-gray-200 bg-white shadow-sm">

                    <div className="border-b border-gray-100 px-5 py-4">

                        <h2 className="font-semibold text-gray-900">
                            Quick Actions
                        </h2>

                        <p className="mt-1 text-xs text-gray-500">
                            HR frequently used services
                        </p>

                    </div>

                    <div className="space-y-2 p-4">

                        <QuickAction
                            to="/employees/create"
                            icon={<UserPlus size={19} />}
                            title="Add Employee"
                            description="Create employee profile"
                        />

                        <QuickAction
                            to="/leave/approvals"
                            icon={<CalendarDays size={19} />}
                            title="Leave Approvals"
                            description="Review pending requests"
                        />

                        <QuickAction
                            to="/attendance"
                            icon={<Clock3 size={19} />}
                            title="Attendance"
                            description="View attendance records"
                        />

                        <QuickAction
                            to="/departments"
                            icon={<Building2 size={19} />}
                            title="Departments"
                            description="Manage departments"
                        />

                        <QuickAction
                            to="/employees/documents"
                            icon={<FileText size={19} />}
                            title="Employee Documents"
                            description="Manage employee documents"
                        />

                    </div>

                </div>

            </div>

            {/* HR Operations */}
            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">

                {/* Leave Management */}
                <div className="rounded-2xl border border-gray-200 bg-white shadow-sm">

                    <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">

                        <div>
                            <h2 className="font-semibold text-gray-900">
                                Leave Management
                            </h2>

                            <p className="mt-1 text-xs text-gray-500">
                                Employee leave operations
                            </p>
                        </div>

                        <Link
                            to="/leave/approvals"
                            className="text-sm font-medium text-blue-600 hover:text-blue-700"
                        >
                            Manage
                        </Link>

                    </div>

                    <div className="p-5">

                        <div className="flex items-center justify-between rounded-xl bg-yellow-50 p-4">

                            <div className="flex items-center gap-3">

                                <div className="rounded-lg bg-yellow-100 p-2 text-yellow-700">
                                    <Clock3 size={20} />
                                </div>

                                <div>
                                    <p className="text-sm font-semibold text-gray-900">
                                        Pending Requests
                                    </p>

                                    <p className="text-xs text-gray-500">
                                        Require HR review
                                    </p>
                                </div>

                            </div>

                            <span className="text-2xl font-bold text-gray-900">
                                {stats.pending_leaves ?? 0}
                            </span>

                        </div>

                        <Link
                            to="/leave/approvals"
                            className="mt-4 flex items-center justify-between rounded-xl border border-gray-200 p-4 hover:bg-gray-50"
                        >
                            <div className="flex items-center gap-3">

                                <CalendarDays
                                    size={20}
                                    className="text-gray-500"
                                />

                                <span className="text-sm font-medium text-gray-700">
                                    Review Leave Requests
                                </span>

                            </div>

                            <ArrowRight
                                size={17}
                                className="text-gray-400"
                            />

                        </Link>

                    </div>

                </div>

                {/* Workforce */}
                <div className="rounded-2xl border border-gray-200 bg-white shadow-sm">

                    <div className="border-b border-gray-100 px-5 py-4">

                        <h2 className="font-semibold text-gray-900">
                            Workforce Overview
                        </h2>

                        <p className="mt-1 text-xs text-gray-500">
                            Current HR workforce information
                        </p>

                    </div>

                    <div className="p-5">

                        <OverviewRow
                            icon={<Users size={19} />}
                            label="Active Employees"
                            value={stats.active_employees ?? 0}
                        />

                        <OverviewRow
                            icon={<UserPlus size={19} />}
                            label="New This Month"
                            value={stats.new_employees ?? 0}
                        />

                        <OverviewRow
                            icon={<CalendarDays size={19} />}
                            label="On Leave Today"
                            value={stats.on_leave_today ?? 0}
                        />

                        <OverviewRow
                            icon={<Building2 size={19} />}
                            label="Departments"
                            value={stats.departments ?? 0}
                        />

                    </div>

                </div>

            </div>

        </div>
    );
};

const StatCard = ({
    title,
    value,
    subtitle,
    icon,
}) => {
    return (
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">

            <div className="flex items-start justify-between">

                <div>
                    <p className="text-sm font-medium text-gray-500">
                        {title}
                    </p>

                    <p className="mt-2 text-3xl font-bold text-gray-900">
                        {value}
                    </p>

                    <p className="mt-1 text-xs text-gray-400">
                        {subtitle}
                    </p>
                </div>

                <div className="rounded-xl bg-gray-100 p-3 text-gray-600">
                    {icon}
                </div>

            </div>

        </div>
    );
};

const ManagementCard = ({
    to,
    icon,
    title,
    description,
}) => {
    return (
        <Link
            to={to}
            className="group rounded-xl border border-gray-100 p-5 transition hover:border-gray-200 hover:bg-gray-50"
        >
            <div className="flex items-start justify-between">

                <div className="rounded-lg bg-gray-100 p-2.5 text-gray-600">
                    {icon}
                </div>

                <ArrowRight
                    size={17}
                    className="text-gray-300 transition group-hover:text-gray-600"
                />

            </div>

            <h3 className="mt-4 text-sm font-semibold text-gray-900">
                {title}
            </h3>

            <p className="mt-1 text-xs leading-5 text-gray-500">
                {description}
            </p>

        </Link>
    );
};

const QuickAction = ({
    to,
    icon,
    title,
    description,
}) => {
    return (
        <Link
            to={to}
            className="flex items-center gap-3 rounded-xl p-3 transition hover:bg-gray-50"
        >

            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-gray-100 text-gray-600">
                {icon}
            </div>

            <div className="min-w-0 flex-1">

                <p className="text-sm font-medium text-gray-900">
                    {title}
                </p>

                <p className="mt-0.5 truncate text-xs text-gray-500">
                    {description}
                </p>

            </div>

            <ArrowRight
                size={16}
                className="text-gray-400"
            />

        </Link>
    );
};

const OverviewRow = ({
    icon,
    label,
    value,
}) => {
    return (
        <div className="flex items-center justify-between border-b border-gray-100 py-4 last:border-b-0">

            <div className="flex items-center gap-3">

                <div className="rounded-lg bg-gray-100 p-2 text-gray-500">
                    {icon}
                </div>

                <span className="text-sm text-gray-600">
                    {label}
                </span>

            </div>

            <span className="font-semibold text-gray-900">
                {value}
            </span>

        </div>
    );
};

const DashboardSkeleton = () => {
    return (
        <div className="min-h-full bg-gray-50 p-4 sm:p-6">

            <div className="animate-pulse">

                <div className="mb-6">
                    <div className="h-4 w-32 rounded bg-gray-200" />
                    <div className="mt-3 h-8 w-56 rounded bg-gray-200" />
                    <div className="mt-2 h-4 w-96 rounded bg-gray-200" />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">

                    {[1, 2, 3, 4, 5].map((item) => (
                        <div
                            key={item}
                            className="h-32 rounded-2xl bg-white"
                        />
                    ))}

                </div>

                <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-3">

                    <div className="h-80 rounded-2xl bg-white xl:col-span-2" />

                    <div className="h-80 rounded-2xl bg-white" />

                </div>

            </div>

        </div>
    );
};

export default HRDashboard;