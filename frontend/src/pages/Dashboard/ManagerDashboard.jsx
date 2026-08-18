import { useEffect, useState } from "react";
import api from "../../services/axios";
import DashboardLayout from "../../components/Layout/DashboardLayout";
import StatCard from "../../components/Dashboard/StatCard";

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

            const response = await api.get("/dashboard");

            setDashboard(response.data?.data || response.data);
        } catch (err) {
            console.error("Manager dashboard error:", err);

            setError(
                err.response?.data?.message ||
                    "Unable to load manager dashboard."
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
                        Manager Dashboard
                    </h1>

                    <p className="mt-1 text-gray-500">
                        Team performance and management overview.
                    </p>
                </div>

                {loading && (
                    <div className="rounded-lg bg-white p-6 shadow">
                        Loading manager dashboard...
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
                                title="Team Members"
                                value={
                                    dashboard?.team_members ?? 0
                                }
                            />

                            <StatCard
                                title="Present Today"
                                value={
                                    dashboard?.present_today ?? 0
                                }
                            />

                            <StatCard
                                title="On Leave"
                                value={
                                    dashboard?.team_on_leave ?? 0
                                }
                            />

                            <StatCard
                                title="Pending Approvals"
                                value={
                                    dashboard?.pending_approvals ?? 0
                                }
                            />

                        </div>

                        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">

                            <div className="rounded-xl bg-white p-6 shadow-sm">
                                <h2 className="mb-4 text-lg font-semibold">
                                    Team Overview
                                </h2>

                                <div className="space-y-4">

                                    <div className="flex items-center justify-between border-b pb-3">
                                        <span className="text-gray-500">
                                            Total Team Members
                                        </span>

                                        <span className="font-semibold">
                                            {dashboard?.team_members ?? 0}
                                        </span>
                                    </div>

                                    <div className="flex items-center justify-between border-b pb-3">
                                        <span className="text-gray-500">
                                            Present Today
                                        </span>

                                        <span className="font-semibold">
                                            {dashboard?.present_today ?? 0}
                                        </span>
                                    </div>

                                    <div className="flex items-center justify-between border-b pb-3">
                                        <span className="text-gray-500">
                                            On Leave
                                        </span>

                                        <span className="font-semibold">
                                            {dashboard?.team_on_leave ?? 0}
                                        </span>
                                    </div>

                                    <div className="flex items-center justify-between">
                                        <span className="text-gray-500">
                                            Pending Approvals
                                        </span>

                                        <span className="font-semibold">
                                            {dashboard?.pending_approvals ?? 0}
                                        </span>
                                    </div>

                                </div>
                            </div>

                            <div className="rounded-xl bg-white p-6 shadow-sm">
                                <h2 className="mb-4 text-lg font-semibold">
                                    Manager Actions
                                </h2>

                                <div className="grid grid-cols-2 gap-3">

                                    <a
                                        href="/team"
                                        className="rounded-lg border p-4 text-center hover:bg-gray-50"
                                    >
                                        My Team
                                    </a>

                                    <a
                                        href="/leaves/pending"
                                        className="rounded-lg border p-4 text-center hover:bg-gray-50"
                                    >
                                        Leave Approvals
                                    </a>

                                    <a
                                        href="/attendance/team"
                                        className="rounded-lg border p-4 text-center hover:bg-gray-50"
                                    >
                                        Team Attendance
                                    </a>

                                    <a
                                        href="/reports/team"
                                        className="rounded-lg border p-4 text-center hover:bg-gray-50"
                                    >
                                        Team Reports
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

export default ManagerDashboard;