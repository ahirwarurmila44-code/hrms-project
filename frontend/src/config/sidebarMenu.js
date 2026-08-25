import {
    LayoutDashboard,
    Users,
    Building2,
    CalendarDays,
    FileText,
    Wallet,
    Settings,
    Shield,
    KeyRound,
    UserPlus,
    CheckCircle,
    BarChart3,
    Plus,
    UserCircle,
} from "lucide-react";

import { PERMISSIONS } from "./permissions";

export const SIDEBAR_MENU = [
    {
        section: "GENERAL",

        items: [
            {
                label: "Dashboard",
                path: "/dashboard",
                icon: LayoutDashboard,
                end: true,
            },

            {
                label: "My Profile",
                path: "/profile",
                icon: UserCircle,
            },
        ],
    },

    {
        section: "ADMINISTRATION",

        items: [
            {
                label: "Users",
                path: "/users",
                icon: Users,
                permission: PERMISSIONS.USERS.VIEW,
            },

            {
                label: "Roles",
                path: "/roles",
                icon: Shield,
                permission: PERMISSIONS.ROLES.VIEW,
            },

            {
                label: "Permissions",
                path: "/permissions",
                icon: KeyRound,
                permission: PERMISSIONS.PERMISSIONS.VIEW,
            },

            {
                label: "Departments",
                path: "/departments",
                icon: Building2,
                permission: PERMISSIONS.DEPARTMENTS.VIEW,
            },
        ],
    },

    {
        section: "MANAGEMENT",

        items: [
            {
                label: "Employees",
                icon: Users,

                permissions: [
                    PERMISSIONS.EMPLOYEES.LIST,
                    PERMISSIONS.EMPLOYEES.VIEW,
                    PERMISSIONS.EMPLOYEES.CREATE,
                ],

                children: [
                    {
                        label: "Employees List",
                        path: "/employees",
                        icon: Users,
                        permission: PERMISSIONS.EMPLOYEES.LIST,
                    },
                    {
                        label: "All Employees",
                        path: "/employees",
                        icon: Users,
                        permission:
                            PERMISSIONS.EMPLOYEES.VIEW,
                    },
                    {
                        label: "Add Employee",
                        path: "/employees/create",
                        icon: UserPlus,
                        permission:
                            PERMISSIONS.EMPLOYEES.CREATE,
                    },
                ],
            },

            {
                label: "Departments",
                icon: Building2,

                permissions: [
                    PERMISSIONS.DEPARTMENTS.VIEW,
                    PERMISSIONS.DEPARTMENTS.CREATE,
                ],

                children: [
                    {
                        label: "All Departments",
                        path: "/departments",
                        icon: Building2,
                        permission:
                            PERMISSIONS.DEPARTMENTS.VIEW,
                    },

                    {
                        label: "Add Department",
                        path: "/departments/create",
                        icon: Plus,
                        permission:
                            PERMISSIONS.DEPARTMENTS.CREATE,
                    },
                ],
            },

            {
                label: "Designations",
                icon: UserCircle,

                permissions: [
                    PERMISSIONS.DESIGNATIONS.VIEW,
                    PERMISSIONS.DESIGNATIONS.CREATE,
                ],

                children: [
                    {
                        label: "All Designations",
                        path: "/designations",
                        icon: UserCircle,
                        permission:
                            PERMISSIONS.DESIGNATIONS.VIEW,
                    },

                    {
                        label: "Add Designation",
                        path: "/designations/create",
                        icon: Plus,
                        permission:
                            PERMISSIONS.DESIGNATIONS.CREATE,
                    },
                ],
            },
        ],
    },

    {
        section: "HR",

        items: [
            {
                label: "Leave Management",
                icon: CalendarDays,

                permissions: [
                    PERMISSIONS.LEAVE.APPLY,
                    PERMISSIONS.LEAVE.APPROVE,
                    PERMISSIONS.LEAVE.VIEW,
                ],

                children: [
                    {
                        label: "Apply Leave",
                        path: "/leaves/apply",
                        icon: FileText,
                        permission:
                            PERMISSIONS.LEAVE.APPLY,
                    },

                    {
                        label: "Leave Approvals",
                        path: "/leaves/approvals",
                        icon: CheckCircle,
                        permission:
                            PERMISSIONS.LEAVE.APPROVE,
                    },

                    {
                        label: "Leave History",
                        path: "/leaves",
                        icon: FileText,
                        permission:
                            PERMISSIONS.LEAVE.VIEW,
                    },
                ],
            },

            {
                label: "Attendance",
                path: "/attendance",
                icon: CalendarDays,
                permission:
                    PERMISSIONS.ATTENDANCE.VIEW,
            },
        ],
    },

    {
        section: "FINANCE",

        items: [
            {
                label: "Payroll",
                icon: Wallet,

                permissions: [
                    PERMISSIONS.PAYROLL.VIEW,
                    PERMISSIONS.PAYROLL.CREATE,
                ],

                children: [
                    {
                        label: "Payroll",
                        path: "/payroll",
                        icon: Wallet,
                        permission:
                            PERMISSIONS.PAYROLL.VIEW,
                    },

                    {
                        label: "Create Payroll",
                        path: "/payroll/create",
                        icon: Plus,
                        permission:
                            PERMISSIONS.PAYROLL.CREATE,
                    },
                ],
            },
        ],
    },

    {
        section: "REPORTS",

        items: [
            {
                label: "Reports",
                icon: BarChart3,
                permission:
                    PERMISSIONS.REPORTS.VIEW,

                children: [
                    {
                        label: "Employee Reports",
                        path: "/reports/employees",
                        icon: Users,
                        permission:
                            PERMISSIONS.REPORTS.VIEW,
                    },

                    {
                        label: "Attendance Reports",
                        path: "/reports/attendance",
                        icon: CalendarDays,
                        permission:
                            PERMISSIONS.REPORTS.VIEW,
                    },

                    {
                        label: "Payroll Reports",
                        path: "/reports/payroll",
                        icon: Wallet,
                        permission:
                            PERMISSIONS.REPORTS.VIEW,
                    },
                ],
            },
        ],
    },

    {
        section: "SYSTEM",

        items: [
            {
                label: "Settings",
                path: "/settings",
                icon: Settings,
                permission:
                    PERMISSIONS.SETTINGS.VIEW,
            },
        ],
    },
];