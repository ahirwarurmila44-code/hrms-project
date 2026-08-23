import { useState } from "react";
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
  UserCog,
  CheckCircle,
  BarChart3,
  Plus,
  ChevronDown,
  ChevronRight,
  LogOut,
  UserCircle,
  Briefcase,
} from "lucide-react";

import { NavLink } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

const Sidebar = ({ mobileOpen, setMobileOpen }) => {
  const { user, logout, hasRole, hasPermission } = useAuth();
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

  const [openManagement, setOpenManagement] = useState(true);
  const [openHR, setOpenHR] = useState(true);
  const [openReports, setOpenReports] = useState(false);

  /*
  |--------------------------------------------------------------------------
  | Permissions
  |--------------------------------------------------------------------------
  */

  const canViewEmployees = hasPermission("employees.view");
  const canCreateEmployees = hasPermission("employees.create");

  const canViewPayroll = hasPermission("payroll.view");
  const canCreatePayroll = hasPermission("payroll.create");

  const canViewReports = hasPermission("reports.view");

  const canApplyLeave = hasPermission("leave.apply");
  const canApproveLeave = hasPermission("leave.approve");

  const canViewAttendance = hasPermission("attendance.view");

  /*
  |--------------------------------------------------------------------------
  | Close mobile sidebar after navigation
  |--------------------------------------------------------------------------
  */

  const handleNavigation = () => {
    if (setMobileOpen) {
      setMobileOpen(false);
    }
  };

  /*
  |--------------------------------------------------------------------------
  | Sidebar
  |--------------------------------------------------------------------------
  */

  return (
    <>
      {/* =========================================================
          MOBILE OVERLAY
      ========================================================== */}

      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* =========================================================
          SIDEBAR
      ========================================================== */}

      <aside
        className={`
          fixed inset-y-0 left-0 z-50
          flex w-72 flex-col
          border-r border-gray-200
          bg-white
          shadow-xl
          transition-transform duration-300
          lg:translate-x-0
          ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        {/* =========================================================
            LOGO
        ========================================================== */}

        <div className="flex h-20 items-center justify-between border-b px-5">
          <div className="flex w-full items-center justify-center">
            <div className="flex w-full items-center justify-center rounded-xl bg-amber-400 px-6 py-3">
              <span className="text-xl font-bold text-gray-900">HRMS</span>
            </div>
          </div>

          {/* Mobile Close */}

          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="ml-3 rounded-lg p-2 text-gray-500 hover:bg-gray-100 lg:hidden"
            aria-label="Close sidebar"
          >
            ✕
          </button>
        </div>

        {/* =========================================================
            USER
        ========================================================== */}

        {/* <div className="border-b px-5 py-5">
          <div className="flex items-center gap-3"> */}
            {/* Avatar */}

            {/* <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-amber-100 font-bold text-amber-600">
              {user?.name?.charAt(0)?.toUpperCase() || "U"}
            </div> */}

            {/* User information */}

            {/* <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-gray-800">
                {user?.name || "User"}
              </p>

              <p className="truncate text-xs text-gray-500">
                {user?.role?.name || user?.role?.slug || "Employee"}
              </p>
            </div>
          </div>
        </div> */}

        {/* =========================================================
            NAVIGATION
        ========================================================== */}

        <nav className="flex-1 overflow-y-auto px-4 py-5">
          {/* =====================================================
              GENERAL
          ====================================================== */}

          <SidebarSection title="GENERAL">
            <SidebarLink
              to="/dashboard"
              label="Dashboard"
              icon={LayoutDashboard}
              end
              onClick={handleNavigation}
            />

            <SidebarLink
              to="/profile"
              label="My Profile"
              icon={UserCircle}
              onClick={handleNavigation}
            />
          </SidebarSection>

          {/* =====================================================
              ADMINISTRATION
          ====================================================== */}

          {hasRole("super_admin") && (
            <SidebarSection title="ADMINISTRATION">
              <SidebarLink
                to="/users"
                label="Users"
                icon={Users}
                onClick={handleNavigation}
              />

              <SidebarLink
                to="/roles"
                label="Roles"
                icon={Shield}
                onClick={handleNavigation}
              />

              <SidebarLink
                to="/permissions"
                label="Permissions"
                icon={KeyRound}
                onClick={handleNavigation}
              />

              <SidebarLink
                to="/departments"
                label="Departments"
                icon={Building2}
                onClick={handleNavigation}
              />
            </SidebarSection>
          )}

          {/* =====================================================
              MANAGEMENT
          ====================================================== */}

          {(canViewEmployees || canCreateEmployees) && (
            <SidebarSection title="MANAGEMENT">
              {/* Employees dropdown */}

              <SidebarDropdownButton
                icon={Users}
                label="Employees"
                open={openManagement}
                onClick={() => setOpenManagement((value) => !value)}
              />

              {openManagement && (
                <div className="ml-4 space-y-1 border-l border-gray-200 pl-3">
                  {canViewEmployees && (
                    <SidebarLink
                      to="/employees"
                      label="All Employees"
                      icon={Users}
                      onClick={handleNavigation}
                    />
                  )}

                  {canCreateEmployees && (
                    <SidebarLink
                      to="/employees/create"
                      label="Add Employee"
                      icon={UserPlus}
                      onClick={handleNavigation}
                    />
                  )}
                </div>
              )}
            </SidebarSection>
          )}

          {/* =====================================================
              HR
          ====================================================== */}

          {(canApplyLeave || canApproveLeave || canViewAttendance) && (
            <SidebarSection title="HR">
              {(canApplyLeave || canApproveLeave) && (
                <>
                  <SidebarDropdownButton
                    icon={CalendarDays}
                    label="Leave Management"
                    open={openHR}
                    onClick={() => setOpenHR((value) => !value)}
                  />

                  {openHR && (
                    <div className="ml-4 space-y-1 border-l border-gray-200 pl-3">
                      {canApplyLeave && (
                        <SidebarLink
                          to="/leaves/apply"
                          label="Apply Leave"
                          icon={FileText}
                          onClick={handleNavigation}
                        />
                      )}

                      {canApproveLeave && (
                        <SidebarLink
                          to="/leaves/approvals"
                          label="Leave Approvals"
                          icon={CheckCircle}
                          onClick={handleNavigation}
                        />
                      )}

                      <SidebarLink
                        to="/leaves"
                        label="Leave History"
                        icon={FileText}
                        onClick={handleNavigation}
                      />
                    </div>
                  )}
                </>
              )}

              {canViewAttendance && (
                <SidebarLink
                  to="/attendance"
                  label="Attendance"
                  icon={CalendarDays}
                  onClick={handleNavigation}
                />
              )}
            </SidebarSection>
          )}

          {/* =====================================================
              FINANCE
          ====================================================== */}

          {(canViewPayroll || canCreatePayroll) && (
            <SidebarSection title="FINANCE">
              <SidebarLink
                to="/payroll"
                label="Payroll"
                icon={Wallet}
                onClick={handleNavigation}
              />

              {canCreatePayroll && (
                <SidebarLink
                  to="/payroll/create"
                  label="Create Payroll"
                  icon={Plus}
                  onClick={handleNavigation}
                />
              )}
            </SidebarSection>
          )}

          {/* =====================================================
              REPORTS
          ====================================================== */}

          {canViewReports && (
            <SidebarSection title="REPORTS">
              <SidebarDropdownButton
                icon={BarChart3}
                label="Reports"
                open={openReports}
                onClick={() => setOpenReports((value) => !value)}
              />

              {openReports && (
                <div className="ml-4 space-y-1 border-l border-gray-200 pl-3">
                  <SidebarLink
                    to="/reports/employees"
                    label="Employee Reports"
                    icon={Users}
                    onClick={handleNavigation}
                  />

                  <SidebarLink
                    to="/reports/attendance"
                    label="Attendance Reports"
                    icon={CalendarDays}
                    onClick={handleNavigation}
                  />

                  <SidebarLink
                    to="/reports/payroll"
                    label="Payroll Reports"
                    icon={Wallet}
                    onClick={handleNavigation}
                  />
                </div>
              )}
            </SidebarSection>
          )}

          {/* =====================================================
              SETTINGS
          ====================================================== */}

          {hasRole("super_admin") && (
            <SidebarSection title="SYSTEM">
              <SidebarLink
                to="/settings"
                label="Settings"
                icon={Settings}
                onClick={handleNavigation}
              />
            </SidebarSection>
          )}
        </nav>

        {/* =========================================================
            LOGOUT
        ========================================================== */}

        <div className="border-t p-4">
          <button
            type="button"
            onClick={logout}
            className="
              flex w-full items-center gap-3
              rounded-xl px-4 py-3
              text-sm font-medium
              text-red-600
              transition
              hover:bg-red-50
            "
          >
            <LogOut size={20} />

            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
};

/*
|--------------------------------------------------------------------------
| Sidebar Section
|--------------------------------------------------------------------------
*/

const SidebarSection = ({ title, children }) => {
  return (
    <div className="mb-6">
      <p className="mb-2 px-4 text-[10px] font-bold tracking-widest text-gray-400">
        {title}
      </p>

      <div className="space-y-1">{children}</div>
    </div>
  );
};

/*
|--------------------------------------------------------------------------
| Sidebar Link
|--------------------------------------------------------------------------
*/

const SidebarLink = ({ to, label, icon: Icon, end = false, onClick }) => {
  return (
    <NavLink
      to={to}
      end={end}
      onClick={onClick}
      className={({ isActive }) =>
        `
          group flex items-center gap-3
          rounded-xl px-4 py-3
          text-sm font-medium
          transition
          ${
            isActive
              ? "bg-amber-400 text-gray-900 shadow-sm"
              : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
          }
        `
      }
    >
      <Icon size={19} strokeWidth={2} className="shrink-0" />

      <span>{label}</span>
    </NavLink>
  );
};

/*
|--------------------------------------------------------------------------
| Sidebar Dropdown Button
|--------------------------------------------------------------------------
*/

const SidebarDropdownButton = ({ icon: Icon, label, open, onClick }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className="
        mb-1 flex w-full
        items-center justify-between
        rounded-xl px-4 py-3
        text-sm font-medium
        text-gray-600
        hover:bg-gray-100
        hover:text-gray-900
      "
    >
      <span className="flex items-center gap-3">
        <Icon size={19} strokeWidth={2} />

        <span>{label}</span>
      </span>

      {open ? <ChevronDown size={17} /> : <ChevronRight size={17} />}
    </button>
  );
};

export default Sidebar;
