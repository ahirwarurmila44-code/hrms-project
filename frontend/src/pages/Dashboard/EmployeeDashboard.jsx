import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
    CalendarDays,
    Clock3,
    FileText,
    UserCircle,
    Wallet,
    ArrowRight,
    CheckCircle2,
    Clock4,
    XCircle,
} from "lucide-react";

import dashboardService from "../../services/dashboardService";

const EmployeeDashboard = () => {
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
            console.error("Employee dashboard error:", err);

            setError(
                err?.response?.data?.message ||
                    "Unable to load dashboard."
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
                <div className="rounded-xl bg-white p-6 text-center shadow-sm">
                    No dashboard data available.
                </div>
            </div>
        );
    }

    const employee = dashboard.employee;
    const stats = dashboard.stats || {};

    const employeeName =
        employee?.name ||
        employee?.full_name ||
        "Employee";

    const department =
        employee?.department?.name ||
        employee?.department_name ||
        "Not assigned";

    const designation =
        employee?.designation?.name ||
        employee?.designation ||
        "Employee";

    const profilePhoto =
        employee?.profile_photo_url ||
        employee?.profile_photo ||
        null;

    return (
        <div className="min-h-full bg-gray-50 p-4 sm:p-6">

            {/* Header */}
            <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

                <div>
                    <p className="text-sm font-medium text-gray-500">
                        Employee Portal
                    </p>

                    <h1 className="mt-1 text-2xl font-bold text-gray-900">
                        Good morning, {employeeName}
                    </h1>

                    <p className="mt-1 text-sm text-gray-500">
                        Here is your work overview for today.
                    </p>
                </div>

                <Link
                    to="/employee/profile"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-gray-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-gray-800"
                >
                    <UserCircle size={18} />
                    My Profile
                </Link>

            </div>

            {/* Employee Profile */}
            <div className="mb-6 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">

                <div className="p-5 sm:p-6">

                    <div className="flex flex-col gap-5 sm:flex-row sm:items-center">

                        {/* Avatar */}
                        <div className="flex-shrink-0">

                            {profilePhoto ? (
                                <img
                                    src={profilePhoto}
                                    alt={employeeName}
                                    className="h-20 w-20 rounded-full object-cover ring-4 ring-gray-100"
                                />
                            ) : (
                                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gray-100 text-gray-500 ring-4 ring-gray-50">
                                    <UserCircle size={42} />
                                </div>
                            )}

                        </div>

                        {/* Employee Information */}
                        <div className="flex-1">

                            <h2 className="text-xl font-semibold text-gray-900">
                                {employeeName}
                            </h2>

                            <p className="mt-1 text-sm text-gray-500">
                                {designation}
                            </p>

                            <div className="mt-3 flex flex-wrap gap-2">

                                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
                                    {department}
                                </span>

                                {employee?.employee_code && (
                                    <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600">
                                        ID: {employee.employee_code}
                                    </span>
                                )}

                                <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700">
                                    Active
                                </span>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

            {/* Statistics */}
            <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

                <StatCard
                    title="Leave Days Used"
                    value={stats.leave_days_used ?? 0}
                    subtitle="Current year"
                    icon={<CalendarDays size={21} />}
                />

                <StatCard
                    title="Pending Leaves"
                    value={stats.pending_leaves ?? 0}
                    subtitle="Awaiting approval"
                    icon={<Clock3 size={21} />}
                />

                <StatCard
                    title="Approved Leaves"
                    value={stats.approved_leaves ?? 0}
                    subtitle="Approved requests"
                    icon={<CheckCircle2 size={21} />}
                />

                <StatCard
                    title="Payslips"
                    value={stats.payslips_count ?? 0}
                    subtitle="Available payslips"
                    icon={<Wallet size={21} />}
                />

            </div>

            {/* Main Content */}
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">

                {/* Attendance */}
                <div className="xl:col-span-2 rounded-2xl border border-gray-200 bg-white shadow-sm">

                    <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">

                        <div>
                            <h2 className="font-semibold text-gray-900">
                                Today's Attendance
                            </h2>

                            <p className="mt-1 text-xs text-gray-500">
                                Your attendance status for today
                            </p>
                        </div>

                        <Link
                            to="/employee/attendance"
                            className="text-sm font-medium text-blue-600 hover:text-blue-700"
                        >
                            View Attendance
                        </Link>

                    </div>

                    <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-3">

                        <AttendanceCard
                            title="Check In"
                            value={
                                dashboard.attendance?.check_in ||
                                "--:--"
                            }
                            icon={<Clock4 size={19} />}
                        />

                        <AttendanceCard
                            title="Check Out"
                            value={
                                dashboard.attendance?.check_out ||
                                "--:--"
                            }
                            icon={<Clock4 size={19} />}
                        />

                        <AttendanceCard
                            title="Status"
                            value={
                                dashboard.attendance?.status ||
                                "Not marked"
                            }
                            icon={<CheckCircle2 size={19} />}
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
                            Frequently used employee services
                        </p>

                    </div>

                    <div className="space-y-2 p-4">

                        <QuickAction
                            to="/employee/leave/apply"
                            icon={<CalendarDays size={19} />}
                            title="Apply Leave"
                            description="Submit a new leave request"
                        />

                        <QuickAction
                            to="/employee/attendance"
                            icon={<Clock3 size={19} />}
                            title="Attendance"
                            description="View attendance history"
                        />

                        <QuickAction
                            to="/employee/payslips"
                            icon={<Wallet size={19} />}
                            title="My Payslips"
                            description="View salary payslips"
                        />

                        <QuickAction
                            to="/employee/profile"
                            icon={<UserCircle size={19} />}
                            title="My Profile"
                            description="Manage your profile"
                        />

                    </div>

                </div>

            </div>

            {/* Leave & Payroll */}
            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">

                {/* Leave Requests */}
                <div className="rounded-2xl border border-gray-200 bg-white shadow-sm">

                    <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">

                        <div>
                            <h2 className="font-semibold text-gray-900">
                                Recent Leave Requests
                            </h2>

                            <p className="mt-1 text-xs text-gray-500">
                                Your latest leave applications
                            </p>
                        </div>

                        <Link
                            to="/employee/leaves"
                            className="text-sm font-medium text-blue-600 hover:text-blue-700"
                        >
                            View All
                        </Link>

                    </div>

                    <div className="divide-y divide-gray-100">

                        {dashboard.recent_leaves?.length > 0 ? (
                            dashboard.recent_leaves.map((leave) => (
                                <LeaveRow
                                    key={leave.id}
                                    leave={leave}
                                />
                            ))
                        ) : (
                            <EmptyState
                                icon={<FileText size={24} />}
                                title="No leave requests"
                                description="You have not submitted any leave requests yet."
                            />
                        )}

                    </div>

                </div>

                {/* Payroll */}
                <div className="rounded-2xl border border-gray-200 bg-white shadow-sm">

                    <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">

                        <div>
                            <h2 className="font-semibold text-gray-900">
                                Latest Payslip
                            </h2>

                            <p className="mt-1 text-xs text-gray-500">
                                Your latest salary information
                            </p>
                        </div>

                        <Link
                            to="/employee/payslips"
                            className="text-sm font-medium text-blue-600 hover:text-blue-700"
                        >
                            View All
                        </Link>

                    </div>

                    {dashboard.latest_payslip ? (
                        <div className="p-5">

                            <div className="flex items-center justify-between">

                                <div>
                                    <p className="text-sm text-gray-500">
                                        Pay Period
                                    </p>

                                    <p className="mt-1 font-semibold text-gray-900">
                                        {dashboard.latest_payslip.period ||
                                            "Current Period"}
                                    </p>
                                </div>

                                <Wallet
                                    size={28}
                                    className="text-gray-400"
                                />

                            </div>

                            <div className="mt-6">

                                <p className="text-sm text-gray-500">
                                    Net Salary
                                </p>

                                <p className="mt-1 text-3xl font-bold text-gray-900">
                                    {dashboard.latest_payslip.net_salary
                                        ? `₹${Number(
                                              dashboard.latest_payslip
                                                  .net_salary
                                          ).toLocaleString("en-IN")}`
                                        : "₹0"}
                                </p>

                            </div>

                            <Link
                                to="/employee/payslips"
                                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
                            >
                                View Payslip
                                <ArrowRight size={16} />
                            </Link>

                        </div>
                    ) : (
                        <EmptyState
                            icon={<Wallet size={24} />}
                            title="No payslip available"
                            description="Your payslip will appear here once payroll is processed."
                        />
                    )}

                </div>

            </div>

        </div>
    );
};

/*
|--------------------------------------------------------------------------
| Stat Card
|--------------------------------------------------------------------------
*/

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

/*
|--------------------------------------------------------------------------
| Attendance Card
|--------------------------------------------------------------------------
*/

const AttendanceCard = ({
    title,
    value,
    icon,
}) => {
    return (
        <div className="rounded-xl border border-gray-100 bg-gray-50 p-4">

            <div className="flex items-center gap-2 text-gray-500">
                {icon}

                <span className="text-sm">
                    {title}
                </span>
            </div>

            <p className="mt-3 text-xl font-semibold text-gray-900">
                {value}
            </p>

        </div>
    );
};

/*
|--------------------------------------------------------------------------
| Quick Action
|--------------------------------------------------------------------------
*/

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

/*
|--------------------------------------------------------------------------
| Leave Row
|--------------------------------------------------------------------------
*/

const LeaveRow = ({ leave }) => {
    const status = String(
        leave.status || "pending"
    ).toLowerCase();

    const statusConfig = {
        approved: {
            icon: <CheckCircle2 size={16} />,
            className: "bg-green-50 text-green-700",
        },

        pending: {
            icon: <Clock4 size={16} />,
            className: "bg-yellow-50 text-yellow-700",
        },

        rejected: {
            icon: <XCircle size={16} />,
            className: "bg-red-50 text-red-700",
        },

        cancelled: {
            icon: <XCircle size={16} />,
            className: "bg-gray-100 text-gray-600",
        },
    };

    const config =
        statusConfig[status] || statusConfig.pending;

    return (
        <div className="flex items-center justify-between gap-4 px-5 py-4">

            <div className="min-w-0">

                <p className="truncate text-sm font-medium text-gray-900">
                    {leave.leave_type?.name ||
                        leave.leave_type ||
                        "Leave"}
                </p>

                <p className="mt-1 text-xs text-gray-500">
                    {leave.start_date || "-"}{" "}
                    {leave.end_date &&
                        `→ ${leave.end_date}`}
                </p>

            </div>

            <span
                className={`inline-flex flex-shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${config.className}`}
            >
                {config.icon}
                {status.charAt(0).toUpperCase() + status.slice(1)}
            </span>

        </div>
    );
};

/*
|--------------------------------------------------------------------------
| Empty State
|--------------------------------------------------------------------------
*/

const EmptyState = ({
    icon,
    title,
    description,
}) => {
    return (
        <div className="flex flex-col items-center justify-center px-6 py-10 text-center">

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

/*
|--------------------------------------------------------------------------
| Loading Skeleton
|--------------------------------------------------------------------------
*/

const DashboardSkeleton = () => {
    return (
        <div className="min-h-full bg-gray-50 p-4 sm:p-6">

            <div className="animate-pulse">

                <div className="mb-6">
                    <div className="h-4 w-28 rounded bg-gray-200" />
                    <div className="mt-3 h-8 w-64 rounded bg-gray-200" />
                    <div className="mt-2 h-4 w-80 rounded bg-gray-200" />
                </div>

                <div className="mb-6 rounded-2xl bg-white p-6">
                    <div className="flex items-center gap-5">
                        <div className="h-20 w-20 rounded-full bg-gray-200" />

                        <div>
                            <div className="h-5 w-40 rounded bg-gray-200" />
                            <div className="mt-2 h-4 w-28 rounded bg-gray-200" />
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

                    {[1, 2, 3, 4].map((item) => (
                        <div
                            key={item}
                            className="h-32 rounded-2xl bg-white"
                        />
                    ))}

                </div>

                <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">

                    <div className="h-72 rounded-2xl bg-white" />

                    <div className="h-72 rounded-2xl bg-white" />

                </div>

            </div>

        </div>
    );
};

export default EmployeeDashboard;