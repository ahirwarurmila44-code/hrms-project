import {
<<<<<<< HEAD
    LayoutDashboard,
    Users,
    Building2,
    CalendarDays,
    FileText,
    Wallet,
    Settings,
} from "lucide-react";

import { NavLink } from "react-router-dom";

const menus = [
    {
        title: "Dashboard",
        path: "/dashboard",
        icon: LayoutDashboard,
    },
    {
        title: "Employees",
        path: "/employees",
        icon: Users,
    },
    {
        title: "Departments",
        path: "/departments",
        icon: Building2,
    },
    {
        title: "Attendance",
        path: "/attendance",
        icon: CalendarDays,
    },
    {
        title: "Leaves",
        path: "/leaves",
        icon: FileText,
    },
    {
        title: "Payroll",
        path: "/payroll",
        icon: Wallet,
    },
    {
        title: "Settings",
        path: "/settings",
        icon: Settings,
    },
];

const Sidebar = () => {
    return (
        <aside className="w-64 h-screen bg-gray-900 text-white p-4">
            <h2 className="text-xl font-bold mb-6 text-white">HRMS</h2>

            <nav>
                {menus.map((menu) => {
                    const Icon = menu.icon;

                    return (
                        <NavLink
                            key={menu.path}
                            to={menu.path}
                            className="flex items-center gap-3 px-4 py-3 rounded hover:bg-gray-700"
                        >
                            <Icon size={20} />
                            <span>{menu.title}</span>
                        </NavLink>
                    );
                })}
=======
    NavLink,
} from "react-router-dom";

import {
    LayoutDashboard,
    Users,
    CalendarCheck,
    CalendarDays,
    Wallet,
    FileText,
} from "lucide-react";

import { useAuth } from "../../hooks/useAuth";

const Sidebar = () => {
    const {
        user,
        hasPermission,
    } = useAuth();

    const menu = [
        {
            label: "Dashboard",
            path: "/dashboard",
            icon: LayoutDashboard,
            permission:
                "dashboard.view",
        },

        {
            label: "Employees",
            path: "/employees",
            icon: Users,
            permission:
                "employees.view",
        },

        {
            label: "Attendance",
            path: "/attendance",
            icon: CalendarCheck,
            permission:
                "attendance.view",
        },

        {
            label: "Leave",
            path: "/leaves",
            icon: CalendarDays,
            permission:
                "leave.view",
        },

        {
            label: "Payroll",
            path: "/payroll",
            icon: Wallet,
            permission:
                "payroll.view",
        },

        {
            label: "Reports",
            path: "/reports",
            icon: FileText,
            permission:
                "reports.view",
        },
    ];

    const visibleMenu =
        menu.filter((item) =>
            hasPermission(
                item.permission
            )
        );

    return (
        <aside className="w-64 bg-slate-900 text-white">
            <div className="border-b border-slate-700 p-5">
                <h1 className="text-xl font-bold">
                    HRMS
                </h1>

                <p className="mt-1 text-xs text-slate-400">
                    {user?.role?.name}
                </p>
            </div>

            <nav className="p-3">
                {visibleMenu.map(
                    (item) => {
                        const Icon =
                            item.icon;

                        return (
                            <NavLink
                                key={
                                    item.path
                                }
                                to={
                                    item.path
                                }
                                className={({
                                    isActive,
                                }) =>
                                    `mb-1 flex items-center gap-3 rounded-lg px-4 py-3 ${
                                        isActive
                                            ? "bg-indigo-600"
                                            : "hover:bg-slate-800"
                                    }`
                                }
                            >
                                <Icon
                                    size={18}
                                />

                                <span>
                                    {
                                        item.label
                                    }
                                </span>
                            </NavLink>
                        );
                    }
                )}
>>>>>>> feature/authentication
            </nav>
        </aside>
    );
};

export default Sidebar;