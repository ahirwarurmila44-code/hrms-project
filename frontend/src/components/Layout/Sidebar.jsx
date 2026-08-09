import {
    LayoutDashboard,
    Users,
    Building2,
    Briefcase,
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
        label: "Designations",
        path: "/designations",
        icon: Briefcase,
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
            </nav>
        </aside>
    );
};

export default Sidebar;