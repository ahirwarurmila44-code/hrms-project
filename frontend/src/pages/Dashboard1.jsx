import EmployeeDashboard from "./EmployeeDashboard";

import HEDashboard from "./HEDashboard";

import ManagerDashboard from "./ManagerDashboard";

import { useAuth } from "../hooks/useAuth";
import Dashboard from "../pages/Dashboard/Dashboard";

const Dashboard = () => {
    const { user } = useAuth();

    const role =
        user?.role?.slug;

    switch (role) {
        case "super_admin":
            return <HEDashboard />;

        case "hr":
            return <HEDashboard />;

        case "manager":
            return <ManagerDashboard />;

        case "employee":
            return <EmployeeDashboard />;

        default:
            return (
                <div className="p-6">
                    Unauthorized role.
                </div>
            );
    }
};

export default Dashboard;// import EmployeeDashboard from "./EmployeeDashboard";

// import HEDashboard from "./HEDashboard";

// import ManagerDashboard from "./ManagerDashboard";

// import { useAuth } from "../hooks/useAuth";
// import Dashboard from "../pages/Dashboard/Dashboard";

