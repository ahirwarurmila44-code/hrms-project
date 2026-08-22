import EmployeeDashboard from "./EmployeeDashboard";
import HEDashboard from "./HEDashboard";
import ManagerDashboard from "./ManagerDashboard";

const Dashboard = () => {
  const user = JSON.parse(localStorage.getItem("hrms_user") || "null");

  const role = user?.role?.slug;
  switch (role) {
    case "super_admin":
    case "hr":
    case "hr_executive":
    case "he":
      return <HEDashboard />;

    case "manager":
      return <ManagerDashboard />;

    case "employee":
    default:
      return <EmployeeDashboard />;
  }
};

export default Dashboard;
