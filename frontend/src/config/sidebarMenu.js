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
                                                {
                                                    label: "All Employees",
                                                    path: "/employees",
                                                    icon: Users,
                                                    permission: PERMISSIONS.EMPLOYEES.VIEW,
                                                },
                                                        
                                            
                                                {
                                                    label: "All Designations",
                                                    path: "/designations",
                                                    icon: UserCircle,
                                                    permission:
                                                        PERMISSIONS.DESIGNATIONS.VIEW,
                                                },
                                                {
                                                    label: "Leaves",
                                                    path: "/leaves",
                                                    icon: FileText,
                                                    permission:
                                                        PERMISSIONS.LEAVE.VIEW,
                                                }, 

                                                {
                                                    label: "Attendance",
                                                    path: "/attendance",
                                                    icon: CalendarDays,
                                                    permission:
                                                        PERMISSIONS.ATTENDANCE.VIEW,
                                                },
                                                { 
                                                    label: "Payroll",
                                                    path: "/payroll",
                                                    icon: Wallet,
                                                    permission:
                                                        PERMISSIONS.PAYROLL.VIEW,
                                                },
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