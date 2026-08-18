import { useEffect, useState } from "react";
import api from "../../services/axios";
import DashboardLayout from "../../components/Layout/DashboardLayout";
import StatCard from "../../components/Dashboard/StatCard";

const HEDashboard = () => {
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
            console.error("HE dashboard error:", err);

            setError(
                err.response?.data?.message ||
                    "Unable to load HR dashboard."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <DashboardLayout>
            <div className="space-y-6">

                <div>
                    <h1 className="text-2xl font-bold text-gray-800">
                        HR Dashboard
                    </h1>

                    <p className="mt-1 text-gray-500">
                        Human Resource management overview.
                    </p>
                </div>

                {loading && (
                    <div className="rounded-lg bg-white p-6 shadow">
                        Loading HR dashboard...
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
                                title="Total Employees"
                                value={
                                    dashboard?.total_employees ?? 0
                                }
                            />

                            <StatCard
                                title="On Leave Today"
                                value={
                                    dashboard?.on_leave_today ?? 0
                                }
                            />

                            <StatCard
                                title="Pending Leaves"
                                value={
                                    dashboard?.pending_leaves ?? 0
                                }
                            />

                            <StatCard
                                title="Departments"
                                value={
                                    dashboard?.total_departments ?? 0
                                }
                            />

                        </div>

                        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">

                            <div className="rounded-xl bg-white p-6 shadow-sm">
                                <div className="mb-4 flex items-center justify-between">
                                    <h2 className="text-lg font-semibold">
                                        Employee Management
                                    </h2>

                                    <a
                                        href="/employees"
                                        className="text-sm font-medium text-blue-600"
                                    >
                                        View All
                                    </a>
                                </div>

                                <div className="space-y-3">

                                    <a
                                        href="/employees"
                                        className="block rounded-lg border p-4 hover:bg-gray-50"
                                    >
                                        <p className="font-medium">
                                            Employees
                                        </p>

                                        <p className="text-sm text-gray-500">
                                            Manage employee records
                                        </p>
                                    </a>

                                    <a
                                        href="/departments"
                                        className="block rounded-lg border p-4 hover:bg-gray-50"
                                    >
                                        <p className="font-medium">
                                            Departments
                                        </p>

                                        <p className="text-sm text-gray-500">
                                            Manage organizational departments
                                        </p>
                                    </a>

                                    <a
                                        href="/designations"
                                        className="block rounded-lg border p-4 hover:bg-gray-50"
                                    >
                                        <p className="font-medium">
                                            Designations
                                        </p>

                                        <p className="text-sm text-gray-500">
                                            Manage employee designations
                                        </p>
                                    </a>

                                </div>
                            </div>

                            <div className="rounded-xl bg-white p-6 shadow-sm">
                                <h2 className="mb-4 text-lg font-semibold">
                                    HR Operations
                                </h2>

                                <div className="grid grid-cols-2 gap-3">

                                    <a
                                        href="/leaves"
                                        className="rounded-lg border p-4 text-center hover:bg-gray-50"
                                    >
                                        Leave Management
                                    </a>

                                    <a
                                        href="/attendance"
                                        className="rounded-lg border p-4 text-center hover:bg-gray-50"
                                    >
                                        Attendance
                                    </a>

                                    <a
                                        href="/payroll"
                                        className="rounded-lg border p-4 text-center hover:bg-gray-50"
                                    >
                                        Payroll
                                    </a>

                                    <a
                                        href="/reports"
                                        className="rounded-lg border p-4 text-center hover:bg-gray-50"
                                    >
                                        Reports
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

export default HEDashboard;