import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
    Users,
    CalendarDays,
    Clock3,
    UserCheck,
    ArrowRight,
    UserCircle,
    CheckCircle2,
    XCircle,
    BriefcaseBusiness,
} from "lucide-react";

import dashboardService from "../../services/dashboardService";

const ManagerDashboard = () => {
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
            console.error("Manager dashboard error:", err);

            setError(
                err?.response?.data?.message ||
                    "Unable to load manager dashboard."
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
    const team = dashboard.team || [];

    return (
        <div className="min-h-full bg-gray-50 p-4 sm:p-6">

            {/* Header */}
            <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

                <div>
                    <p className="text-sm font-medium text-gray-500">
                        Management Portal
                    </p>

                    <h1 className="mt-1 text-2xl font-bold text-gray-900">
                        Manager Dashboard
                    </h1>

                    <p className="mt-1 text-sm text-gray-500">
                        Monitor your team, attendance and leave requests.
                    </p>
                </div>

                <Link
                    to="/manager/team"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-gray-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-gray-800"
                >
                    <Users size={18} />
                    View My Team
                </Link>

            </div>

            {/* Stats */}
            <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">

                <StatCard
                    title="Team Members"
                    value={stats.team_members ?? 0}
                    subtitle="Active employees"
                    icon={<Users size={21} />}
                />

                <StatCard
                    title="On Leave Today"
                    value={stats.on_leave_today ?? 0}
                    subtitle="Team members"
                    icon={<CalendarDays size={21} />}
                />

                <StatCard
                    title="Pending Leaves"
                    value={stats.pending_leaves ?? 0}
                    subtitle="Need your approval"
                    icon={<Clock3 size={21} />}
                />

            </div>

            {/* Main Grid */}
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">

                {/* Team */}
                <div className="xl:col-span-2 rounded-2xl border border-gray-200 bg-white shadow-sm">

                    <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">

                        <div>
                            <h2 className="font-semibold text-gray-900">
                                My Team
                            </h2>

                            <p className="mt-1 text-xs text-gray-500">
                                Your active team members
                            </p>
                        </div>

                        <Link
                            to="/manager/team"
                            className="text-sm font-medium text-blue-600 hover:text-blue-700"
                        >
                            View All
                        </Link>

                    </div>

                    <div className="divide-y divide-gray-100">

                        {team.length > 0 ? (
                            team.map((employee) => (
                                <TeamMember
                                    key={employee.id}
                                    employee={employee}
                                />
                            ))
                        ) : (
                            <EmptyState
                                icon={<Users size={25} />}
                                title="No team members"
                                description="No active team members are currently assigned to you."
                            />
                        )}

                    </div>

                </div>

                {/* Quick Actions */}
                <div className="rounded-2xl border border-gray-200 bg-white shadow-sm">

                    <div className="border-b border-gray-100 px-5 py-4">

                        <h2 className="font-semibold text-gray-900">
                            Quick Actions
                        </h2>

                        <p className="mt-1 text-xs text-gray-500">
                            Team management shortcuts
                        </p>

                    </div>

                    <div className="space-y-2 p-4">

                        <QuickAction
                            to="/manager/team"
                            icon={<Users size={19} />}
                            title="My Team"
                            description="View your team members"
                        />

                        <QuickAction
                            to="/manager/leave-approvals"
                            icon={<CalendarDays size={19} />}
                            title="Leave Approvals"
                            description="Review team leave requests"
                        />

                        <QuickAction
                            to="/manager/attendance"
                            icon={<Clock3 size={19} />}
                            title="Team Attendance"
                            description="Monitor attendance"
                        />

                        <QuickAction
                            to="/manager/performance"
                            icon={<BriefcaseBusiness size={19} />}
                            title="Performance"
                            description="Manage team performance"
                        />

                    </div>

                </div>

            </div>

            {/* Approval & Attendance */}
            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">

                {/* Leave Approval */}
                <div className="rounded-2xl border border-gray-200 bg-white shadow-sm">

                    <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">

                        <div>
                            <h2 className="font-semibold text-gray-900">
                                Leave Approvals
                            </h2>

                            <p className="mt-1 text-xs text-gray-500">
                                Requests requiring your attention
                            </p>
                        </div>

                        <Link
                            to="/manager/leave-approvals"
                            className="text-sm font-medium text-blue-600 hover:text-blue-700"
                        >
                            Review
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
                                        Waiting for approval
                                    </p>
                                </div>

                            </div>

                            <span className="text-2xl font-bold text-gray-900">
                                {stats.pending_leaves ?? 0}
                            </span>

                        </div>

                        <Link
                            to="/manager/leave-approvals"
                            className="mt-4 flex items-center justify-between rounded-xl border border-gray-200 p-4 hover:bg-gray-50"
                        >
                            <span className="text-sm font-medium text-gray-700">
                                Open Leave Approvals
                            </span>

                            <ArrowRight
                                size={17}
                                className="text-gray-400"
                            />
                        </Link>

                    </div>

                </div>

                {/* Attendance */}
                <div className="rounded-2xl border border-gray-200 bg-white shadow-sm">

                    <div className="border-b border-gray-100 px-5 py-4">

                        <h2 className="font-semibold text-gray-900">
                            Team Attendance
                        </h2>

                        <p className="mt-1 text-xs text-gray-500">
                            Today's team attendance overview
                        </p>

                    </div>

                    <div className="p-5">

                        <AttendanceOverview
                            label="Present"
                            value={
                                dashboard.attendance?.present ??
                                0
                            }
                            icon={<CheckCircle2 size={19} />}
                        />

                        <AttendanceOverview
                            label="Absent"
                            value={
                                dashboard.attendance?.absent ??
                                0
                            }
                            icon={<XCircle size={19} />}
                        />

                        <AttendanceOverview
                            label="On Leave"
                            value={
                                stats.on_leave_today ?? 0
                            }
                            icon={<CalendarDays size={19} />}
                        />

                        <Link
                            to="/manager/attendance"
                            className="mt-4 flex items-center justify-center gap-2 rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
                        >
                            View Attendance
                            <ArrowRight size={16} />
                        </Link>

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

const TeamMember = ({ employee }) => {
    const name =
        employee.name ||
        employee.full_name ||
        "Employee";

    const designation =
        employee.designation?.name ||
        employee.designation ||
        "Employee";

    const department =
        employee.department?.name ||
        "Department not assigned";

    const photo =
        employee.profile_photo_url ||
        employee.profile_photo ||
        null;

    return (
        <div className="flex items-center gap-4 px-5 py-4">

            {photo ? (
                <img
                    src={photo}
                    alt={name}
                    className="h-11 w-11 rounded-full object-cover"
                />
            ) : (
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gray-100 text-gray-500">
                    <UserCircle size={28} />
                </div>
            )}

            <div className="min-w-0 flex-1">

                <p className="truncate text-sm font-semibold text-gray-900">
                    {name}
                </p>

                <p className="mt-0.5 truncate text-xs text-gray-500">
                    {designation}
                </p>

                <p className="mt-0.5 truncate text-xs text-gray-400">
                    {department}
                </p>

            </div>

            <Link
                to={`/manager/team/${employee.id}`}
                className="rounded-lg p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-700"
            >
                <ArrowRight size={17} />
            </Link>

        </div>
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

const AttendanceOverview = ({
    label,
    value,
    icon,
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

const EmptyState = ({
    icon,
    title,
    description,
}) => {
    return (
        <div className="flex flex-col items-center justify-center px-6 py-12 text-center">

            <div className="rounded-full bg-gray-100 p-3 text-gray-400">
                {icon}
            </div>

            <h3 className="mt-3 text-sm font-semibold text-gray-900">
                {title}
            </h3>

            <p className="mt-1 max-w-sm text-xs text-gray-500">
                {description}
            </p>

        </div>
    );
};

const DashboardSkeleton = () => {
    return (
        <div className="min-h-full bg-gray-50 p-4 sm:p-6">

            <div className="animate-pulse">

                <div className="mb-6">
                    <div className="h-4 w-36 rounded bg-gray-200" />
                    <div className="mt-3 h-8 w-64 rounded bg-gray-200" />
                    <div className="mt-2 h-4 w-96 rounded bg-gray-200" />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

                    {[1, 2, 3].map((item) => (
                        <div
                            key={item}
                            className="h-32 rounded-2xl bg-white"
                        />
                    ))}

                </div>

                <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-3">

                    <div className="h-96 rounded-2xl bg-white xl:col-span-2" />

                    <div className="h-96 rounded-2xl bg-white" />

                </div>

            </div>

        </div>
    );
};

export default ManagerDashboard;