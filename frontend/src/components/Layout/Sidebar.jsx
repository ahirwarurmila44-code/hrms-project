import {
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
            </nav>
        </aside>
    );
};

export default Sidebar;