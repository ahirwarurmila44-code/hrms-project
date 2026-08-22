import Sidebar from "./Sidebar";
// import Navbar from "./Navbar";

export default function DashboardLayout({ children }) {
    return (
        <div className="min-h-screen bg-slate-100 flex">

            <Sidebar />

            <div className="flex-1 flex flex-col">

                {/* <Navbar /> */}

                <main className="p-6">

                    {children}

import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";

const DashboardLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("hrms_user") || "null");

  /*
    |--------------------------------------------------------------------------
    | Current Role
    |--------------------------------------------------------------------------
    */

  const role = user?.role?.slug || "employee";

  /*
    |--------------------------------------------------------------------------
    | Logout
    |--------------------------------------------------------------------------
    */

  const handleLogout = () => {
    localStorage.removeItem("hrms_token");
    localStorage.removeItem("hrms_user");

    navigate("/login", {
      replace: true,
    });
  };

  /*
    |--------------------------------------------------------------------------
    | Navigation
    |--------------------------------------------------------------------------
    */

  const employeeMenu = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: "📊",
    },
    {
      name: "My Profile",
      path: "/profile",
      icon: "👤",
    },
    {
      name: "Attendance",
      path: "/attendance",
      icon: "🕐",
    },
    {
      name: "Leave",
      path: "/leave",
      icon: "📅",
    },
    {
      name: "Payslips",
      path: "/payslips",
      icon: "💰",
    },
  ];

  const managerMenu = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: "📊",
    },
    {
      name: "My Profile",
      path: "/profile",
      icon: "👤",
    },
    {
      name: "My Team",
      path: "/employees",
      icon: "👥",
    },
    {
      name: "Attendance",
      path: "/attendance",
      icon: "🕐",
    },
    {
      name: "Leave Requests",
      path: "/leave",
      icon: "📅",
    },
  ];

  const hrMenu = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: "📊",
    },
    {
      name: "Employees",
      path: "/employees",
      icon: "👥",
    },
    {
      name: "Departments",
      path: "/departments",
      icon: "🏢",
    },
    {
      name: "Attendance",
      path: "/attendance",
      icon: "🕐",
    },
    {
      name: "Leave Management",
      path: "/leave",
      icon: "📅",
    },
    {
      name: "Payroll",
      path: "/payroll",
      icon: "💰",
    },
  ];

  /*
    |--------------------------------------------------------------------------
    | Select menu based on role
    |--------------------------------------------------------------------------
    */

  let navItems = employeeMenu;

  if (
    role === "hr" ||
    role === "hr_executive" ||
    role === "he" ||
    role === "super_admin"
  ) {
    navItems = hrMenu;
  }

  if (role === "manager") {
    navItems = managerMenu;
  }

  /*
    |--------------------------------------------------------------------------
    | Portal title
    |--------------------------------------------------------------------------
    */

  const portalTitle =
    role === "manager"
      ? "Manager Portal"
      : role === "hr" ||
          role === "hr_executive" ||
          role === "he" ||
          role === "super_admin"
        ? "HR Portal"
        : "Employee Portal";

  return (
    <div className="min-h-screen bg-gray-100">
      {/* =====================================================
                MOBILE OVERLAY
            ====================================================== */}

      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* =====================================================
                SIDEBAR
            ====================================================== */}

      <aside
        className={`
                    fixed inset-y-0 left-0 z-40 w-64
                    transform bg-gray-900 text-white
                    transition-transform duration-300
                    lg:translate-x-0
                    ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
                `}
      >
        {/* Logo */}

        <div className="flex h-16 items-center border-b border-gray-700 px-6">
          <h1 className="text-xl font-bold">HRMS</h1>
        </div>

        {/* User */}

                </main>

        <div className="border-b border-gray-700 px-5 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 font-semibold">
              {user?.name ? user.name.charAt(0).toUpperCase() : "U"}
            </div>

            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">
                {user?.name || "User"}
              </p>

              <p className="truncate text-xs text-gray-400">
                {user?.email || ""}
              </p>
            </div>
          </div>
        </div>
<<<<<<< HEAD

        {/* Navigation */}

        <nav className="space-y-1 p-4">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `
                                flex items-center gap-3
                                rounded-lg px-4 py-3
                                text-sm font-medium
                                transition
                                ${
                                  isActive
                                    ? "bg-blue-600 text-white"
                                    : "text-gray-300 hover:bg-gray-800 hover:text-white"
                                }
                                `
              }
            >
              <span>{item.icon}</span>

              <span>{item.name}</span>
            </NavLink>
          ))}
        </nav>

        {/* Logout */}

        <div className="absolute bottom-0 w-full border-t border-gray-700 p-4">
          <button
            type="button"
            onClick={handleLogout}
            className="
                            flex w-full items-center gap-3
                            rounded-lg px-4 py-3
                            text-sm font-medium
                            text-gray-300
                            transition
                            hover:bg-red-600
                            hover:text-white
                        "
          >
            <span>🚪</span>

            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* =====================================================
                MAIN AREA
            ====================================================== */}

      <div className="lg:pl-64">
        {/* Header */}

        <header
          className="
                        sticky top-0 z-20
                        flex h-16 items-center
                        justify-between
                        border-b bg-white
                        px-4 shadow-sm
                        sm:px-6
                    "
        >
          {/* Mobile Menu */}

          <button
            type="button"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="
                            rounded-lg p-2
                            text-gray-600
                            hover:bg-gray-100
                            lg:hidden
                        "
          >
            ☰
          </button>

          {/* Portal */}

          <div className="hidden lg:block">
            <h2 className="text-lg font-semibold text-gray-800">
              {portalTitle}
            </h2>
          </div>

          {/* User */}

          <div className="ml-auto flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-semibold text-gray-800">
                {user?.name || "User"}
              </p>

              <p className="text-xs capitalize text-gray-500">
                {role.replaceAll("_", " ")}
              </p>
            </div>

            <div
              className="
                                flex h-9 w-9
                                items-center justify-center
                                rounded-full
                                bg-blue-600
                                text-sm font-semibold
                                text-white
                            "
            >
              {user?.name ? user.name.charAt(0).toUpperCase() : "U"}
            </div>
          </div>
        </header>

        {/* =================================================
                    PAGE CONTENT

                    IMPORTANT:
                    Outlet renders the matched child route.
                ================================================== */}

        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;

