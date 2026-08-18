import { useEffect, useState } from "react";
import api from "../../services/axios";
import DashboardLayout from "../../components/Layout/DashboardLayout";
import StatCard from "../../components/Dashboard/StatCard";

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

            const response = await api.get("/dashboard");

            setDashboard(response.data?.data || response.data);
        } catch (err) {
            console.error("Employee dashboard error:", err);

            setError(
                err.response?.data?.message ||
                    "Unable to load dashboard."
            );
        } finally {
            setLoading(false);
        }
    };

    const user = JSON.parse(
        localStorage.getItem("hrms_user") || "null"
    );

    return (
        <DashboardLayout>
            <div className="space-y-6">

                <div>
                    <h1 className="text-2xl font-bold text-gray-800">
                        Employee Dashboard
                    </h1>

                    <p className="mt-1 text-gray-500">
                        Welcome back, {user?.name || "Employee"}.
                    </p>
                </div>

                {loading && (
                    <div className="rounded-lg bg-white p-6 shadow">
                        Loading dashboard...
                    </div>
                )}

                {error && (
                    <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">
                        {error}
                    </div>
                )}

                {!loading && !error && (
                    <>
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">

                            <StatCard
                                title="Attendance"
                                value={
                                    dashboard?.attendance_percentage
                                        ? `${dashboard.attendance_percentage}%`
                                        : "0%"
                                }
                            />

                            <StatCard
                                title="Leave Balance"
                                value={
                                    dashboard?.leave_balance ?? 0
                                }
                            />

                            <StatCard
                                title="Pending Leaves"
                                value={
                                    dashboard?.pending_leaves ?? 0
                                }
                            />

                            <StatCard
                                title="Payslips"
                                value={
                                    dashboard?.payslips_count ?? 0
                                }
                            />

                        </div>

                        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">

                            <div className="rounded-xl bg-white p-6 shadow-sm">
                                <h2 className="mb-4 text-lg font-semibold text-gray-800">
                                    My Profile
                                </h2>

                                <div className="space-y-3 text-sm">

                                    <div className="flex justify-between">
                                        <span className="text-gray-500">
                                            Name
                                        </span>

                                        <span className="font-medium">
                                            {user?.name || "-"}
                                        </span>
                                    </div>

                                    <div className="flex justify-between">
                                        <span className="text-gray-500">
                                            Email
                                        </span>

                                        <span className="font-medium">
                                            {user?.email || "-"}
                                        </span>
                                    </div>

                                    <div className="flex justify-between">
                                        <span className="text-gray-500">
                                            Employee ID
                                        </span>

                                        <span className="font-medium">
                                            {dashboard?.employee_code || "-"}
                                        </span>
                                    </div>

                                </div>
                            </div>

                            <div className="rounded-xl bg-white p-6 shadow-sm">
                                <h2 className="mb-4 text-lg font-semibold text-gray-800">
                                    Quick Actions
                                </h2>

                                <div className="grid grid-cols-2 gap-3">

                                    <a
                                        href="/leave"
                                        className="rounded-lg border p-4 text-center text-sm font-medium hover:bg-gray-50"
                                    >
                                        Apply Leave
                                    </a>

                                    <a
                                        href="/attendance"
                                        className="rounded-lg border p-4 text-center text-sm font-medium hover:bg-gray-50"
                                    >
                                        Attendance
                                    </a>

                                    <a
                                        href="/payslips"
                                        className="rounded-lg border p-4 text-center text-sm font-medium hover:bg-gray-50"
                                    >
                                        Payslips
                                    </a>

                                    <a
                                        href="/profile"
                                        className="rounded-lg border p-4 text-center text-sm font-medium hover:bg-gray-50"
                                    >
                                        My Profile
                                    </a>

                                </div>
                            </div>

                        </div>
                    </>
                )}
            </div>
        </DashboardLayout>
    );
};

export default EmployeeDashboard;