import { useEffect, useState } from "react";

import { useAuth } from "../../hooks/useAuth";

import authService from "../../services/authService";

const Dashboard = () => {
  const { user, logout } = useAuth();

  const [dashboard, setDashboard] = useState(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const response = await authService.dashboard();

        setDashboard(response);
      } catch (error) {
        console.error("Dashboard error:", error);
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, []);

  return (
    <div className="p-8">
      <div className="flex justify-between">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>

          <p>Welcome, {user?.name}</p>

          <p>Role: {user?.role?.name}</p>
        </div>

        <button
          onClick={logout}
          className="rounded bg-red-500 px-4 py-2 text-white"
        >
          Logout
        </button>
      </div>

      {loading ? (
        <p>Loading dashboard...</p>
      ) : (
        <pre>{JSON.stringify(dashboard, null, 2)}</pre>
      )}
    </div>
  );
};

export default Dashboard;
