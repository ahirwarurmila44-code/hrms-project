import StatCard from "../../components/Dashboard/StatCard";

const AdminDashboard = ({ data }) => {
    const { stats } = data;

    return (
        <div className="p-6 space-y-6">

            <div>
                <h1 className="text-2xl font-semibold text-gray-900">
                    Admin Dashboard
                </h1>

                <p className="text-sm text-gray-500 mt-1">
                    Overview of your HRMS system
                </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

                <StatCard
                    title="Total Employees"
                    value={stats.total_employees}
                />

                <StatCard
                    title="Active Employees"
                    value={stats.active_employees}
                />

                <StatCard
                    title="Departments"
                    value={stats.total_departments}
                />

                <StatCard
                    title="On Leave Today"
                    value={stats.on_leave_today}
                />

            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                <div className="bg-white rounded-xl border p-6">
                    <h2 className="font-semibold">
                        Leave Management
                    </h2>

                    <p className="text-gray-500 mt-2">
                        {stats.pending_leaves} pending leave requests
                    </p>
                </div>

                <div className="bg-white rounded-xl border p-6">
                    <h2 className="font-semibold">
                        Payroll
                    </h2>

                    <p className="text-gray-500 mt-2">
                        View and manage payroll runs
                    </p>
                </div>

            </div>

        </div>
    );
};

export default AdminDashboard;