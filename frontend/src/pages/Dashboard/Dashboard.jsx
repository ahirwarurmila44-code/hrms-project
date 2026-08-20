<<<<<<< HEAD
import DashboardLayout from "../../components/Layout/DashboardLayout";

export default function Dashboard() {
    return (

        <DashboardLayout>

            Dashboard Content

        </DashboardLayout>

    );
}


// import {
//     Users,
//     Building2,
//     CalendarCheck,
//     Wallet,
//     Bell,
//     Search,
//     Menu,
// } from "lucide-react";

// import LogoutButton from "../../components/Auth/LogoutButton";


// export default function Dashboard() {

//     return (

//         <div className="min-h-screen bg-primary-100 flex">

//             {/* Sidebar */}

//             <aside className="w-72 bg-sky-900/50 text-white border-b border-success-700">

//                 <div className="h-20 flex items-center px-8 border-b border-success-700">

//                     <h2 className="text-2xl font-bold text-red-400">
//                         HRMS
//                     </h2>

//                 </div>

//                 <nav className="mt-6 space-y-2 px-4">

//                     <SidebarItem title="Dashboard" />

//                     <SidebarItem title="Employees" />

//                     <SidebarItem title="Departments" />

//                     <SidebarItem title="Attendance" />

//                     <SidebarItem title="Payroll" />

//                     <SidebarItem title="Leaves" />

//                     <SidebarItem title="Settings" />

//                 </nav>

//             </aside>

//             {/* Content */}

//             <div className="flex-1">

//                 {/* Navbar */}

//                 <header className="bg-white h-20 shadow-sm flex items-center justify-between px-8">

//                     <div className="flex items-center gap-4">

//                         <Menu className="w-6 h-6"/>

//                         <div className="relative">

//                             <Search className="absolute left-3 top-3 text-gray-400 w-5"/>

//                             <input
//                                 placeholder="Search..."
//                                 className="pl-10 w-80 h-11 rounded-xl border border-gray-200 outline-none focus:border-amber-400"
//                             />

//                         </div>

//                     </div>

//                     <div className="flex items-center gap-5">

//                         <Bell className="w-6 h-6"/>

//                         <img
//                             src="https://i.pravatar.cc/100"
//                             className="w-10 h-10 rounded-full"
//                         />

//                         <LogoutButton/>

//                     </div>

//                 </header>

//                 {/* Body */}

//                 <main className="p-8">

//                     <h1 className="text-3xl font-bold">

//                         Welcome Back 👋

//                     </h1>

//                     <p className="text-gray-500 mt-2">

//                         HR Management Dashboard

//                     </p>

//                     {/* Cards */}

//                     <div className="grid grid-cols-4 gap-6 mt-8">

//                         <StatCard
//                             title="Employees"
//                             value="245"
//                             icon={<Users />}
//                             color="bg-blue-500"
//                         />

//                         <StatCard
//                             title="Departments"
//                             value="12"
//                             icon={<Building2 />}
//                             color="bg-green-500"
//                         />

//                         <StatCard
//                             title="Attendance"
//                             value="92%"
//                             icon={<CalendarCheck />}
//                             color="bg-orange-500"
//                         />

//                         <StatCard
//                             title="Payroll"
//                             value="₹8.4L"
//                             icon={<Wallet />}
//                             color="bg-purple-500"
//                         />

//                     </div>

//                     {/* Tables */}

//                     <div className="grid grid-cols-3 gap-6 mt-8">

//                         <div className="col-span-2 bg-white rounded-2xl shadow p-6">

//                             <h3 className="font-semibold text-lg">

//                                 Recent Employees

//                             </h3>

//                             <div className="mt-6 text-gray-500">

//                                 Table goes here...

//                             </div>

//                         </div>

//                         <div className="bg-white rounded-2xl shadow p-6">

//                             <h3 className="font-semibold">

//                                 Recent Activities

//                             </h3>

//                         </div>

//                     </div>

//                 </main>

//             </div>

//         </div>

//     );

// }

// function SidebarItem({ title }) {

//     return (

//         <button className="w-full rounded-xl px-5 py-3 text-left hover:bg-slate-800 transition">

//             {title}

//         </button>

//     );

// }

// function StatCard({ title, value, icon, color }) {

//     return (

//         <div className="bg-white rounded-2xl shadow-sm p-6">

//             <div className="flex justify-between">

//                 <div>

//                     <p className="text-gray-500">

//                         {title}

//                     </p>

//                     <h2 className="text-3xl font-bold mt-3">

//                         {value}

//                     </h2>

//                 </div>

//                 <div className={`${color} text-white w-14 h-14 rounded-xl flex items-center justify-center`}>

//                     {icon}

//                 </div>

//             </div>

//         </div>

//     );

// }

// ===================================================================

// import { useAuth } from "../../context/AuthContext";
// import LogoutButton from "../../components/Auth/LogoutButton";

// const Dashboard = () => {

//     const { user } = useAuth();

//     return (
//         <div className="container mt-5">

//             <div className="d-flex justify-content-between align-items-center">

//                 <div>
//                     <h2>Dashboard</h2>
//                     <p>Welcome, {user?.name}</p>
//                 </div>

//                 <LogoutButton />

//             </div>

//         </div>
//     );
// };

// export default Dashboard;
=======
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
>>>>>>> feature/authentication
