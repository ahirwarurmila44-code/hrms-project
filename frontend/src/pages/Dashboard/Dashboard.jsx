import EmployeeDashboard from "./EmployeeDashboard";
import HEDashboard from "./HEDashboard";
import ManagerDashboard from "./ManagerDashboard";

const Dashboard = () => {
    const user = JSON.parse(
        localStorage.getItem("hrms_user") || "null"
    );

    const roles = user?.roles || [];

    const hasRole = (role) => {
        return roles.some((item) => {
            if (typeof item === "string") {
                return item.toLowerCase() === role.toLowerCase();
            }

            return (
                item?.name?.toLowerCase() === role.toLowerCase()
            );
        });
    };

    if (hasRole("HE") || hasRole("HR") || hasRole("HR Executive")) {
        return <HEDashboard />;
    }

    if (hasRole("Manager")) {
        return <ManagerDashboard />;
    }

    return <EmployeeDashboard />;
};

export default Dashboard;