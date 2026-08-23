import { useAuth } from "../../hooks/useAuth";

import SuperAdminDashboard from "./roles/SuperAdminDashboard";
import HRManagerDashboard from "./roles/HRManagerDashboard";
import ManagerDashboard from "./roles/ManagerDashboard";
import EmployeeDashboard from "./roles/EmployeeDashboard";

const Dashboard = () => {
  const { user, loading, hasRole } = useAuth();
  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <p className="text-sm text-gray-500">Loading dashboard...</p>
      </div>
    );
<<<<<<< HEAD
}

// we'll build:

// Department CRUD
// Designation CRUD
// Department → Designation relationship
// Department → Employee relationship
// Foreign keys
// Eloquent relationships
// Repository + Service architecture
// Form Requests
// API Resources
// Search
// Pagination
// Delete protection
// React dependent dropdown
// Axios services
// Postman testing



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
  }

  if (!user) {
    return null;
  }

  /*
    |--------------------------------------------------------------------------
    | Super Admin
    |--------------------------------------------------------------------------
    */

  if (hasRole("super_admin")) {
    return <SuperAdminDashboard />;
  }

  /*
    |--------------------------------------------------------------------------
    | HR Manager
    |--------------------------------------------------------------------------
    */

  if (hasRole("hr_manager")) {
    return <HRManagerDashboard />;
  }

  /*
    |--------------------------------------------------------------------------
    | Manager
    |--------------------------------------------------------------------------
    */

  if (hasRole("manager")) {
    return <ManagerDashboard />;
  }

  /*
    |--------------------------------------------------------------------------
    | Employee
    |--------------------------------------------------------------------------
    */

  if (hasRole("employee")) {
    return <EmployeeDashboard />;
  }

  /*
    |--------------------------------------------------------------------------
    | Unknown Role
    |--------------------------------------------------------------------------
    */

  return (
    <div className="p-6">
      <div className="rounded-2xl border border-red-200 bg-red-50 p-6">
        <h2 className="font-semibold text-red-700">Unauthorized</h2>

        <p className="mt-2 text-sm text-red-600">
          Your account does not have a valid HRMS role.
        </p>
      </div>
    </div>
  );
};

export default Dashboard;
>>>>>>> origin/main
