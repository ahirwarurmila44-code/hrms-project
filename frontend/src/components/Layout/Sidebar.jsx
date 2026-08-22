import {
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
import { useAuth } from "../../hooks/useAuth";
import SidebarItem from "./SideBarItem";

const Sidebar = ({ mobileOpen, setMobileOpen }) => {
  const { user, logout, hasRole, hasPermission } = useAuth();

  const [openManagement, setOpenManagement] = useState(true);

  const [openHR, setOpenHR] = useState(true);

  const [openReports, setOpenReports] = useState(false);

  /**
   * ---------------------------------------------------------
   * Sidebar permission helpers
   * ---------------------------------------------------------
   */

  const canViewEmployees = hasPermission("employees.view");

  const canCreateEmployees = hasPermission("employees.create");

  const canViewPayroll = hasPermission("payroll.view");

  const canCreatePayroll = hasPermission("payroll.create");

  const canViewReports = hasPermission("reports.view");

  const canApplyLeave = hasPermission("leave.apply");

  const canApproveLeave = hasPermission("leave.approve");

  return (
    <>
      {/* ================================================= */}
      {/* MOBILE OVERLAY */}
      {/* ================================================= */}

      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* ================================================= */}
      {/* SIDEBAR */}
      {/* ================================================= */}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-gray-200 bg-white transition-transform duration-300 lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* ================================================= */}
        {/* LOGO */}
        {/* ================================================= */}

        <div className="flex h-20 items-center justify-between border-b px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-full px-22 items-center justify-center rounded-xl bg-amber-400 text-xl font-bold text-gray-900">
              HRMS
            </div>

            <div>
              {/* <h1 className="text-lg font-bold text-gray-800">HRMS</h1> */}

              {/* <p className="text-xs text-gray-400">Human Resource System</p> */}
            </div>
          </div>

          {/* Mobile close */}

          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 lg:hidden"
          >
            ✕
          </button>
        </div>

        {/* ================================================= */}
        {/* USER */}
        {/* ================================================= */}

        {/* <div className="border-b px-5 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-amber-100 font-bold text-amber-600">
              {user?.name?.charAt(0)?.toUpperCase()}
            </div>

            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-gray-800">
                {user?.name}
              </p>

              <p className="truncate text-xs text-gray-500">
                {user?.role?.name || user?.role?.slug}
              </p>
            </div>
          </div>
        </div> */}

        {/* ================================================= */}
        {/* NAVIGATION */}
        {/* ================================================= */}

        <nav className="flex-1 overflow-y-auto px-4 py-5">
          {/* GENERAL */}

          <SidebarSection title="GENERAL">
            <SidebarItem to="/dashboard" label="Dashboard" icon="📊" end />

            <SidebarItem to="/profile" label="My Profile" icon="👤" />
          </SidebarSection>

          {/* ================================================= */}
          {/* ADMIN / MANAGEMENT */}
          {/* ================================================= */}

          {hasRole("super_admin") && (
            <SidebarSection title="ADMINISTRATION">
              <SidebarItem to="/users" label="Users" icon="👥" />

              <SidebarItem to="/roles" label="Roles" icon="🛡️" />

              <SidebarItem to="/permissions" label="Permissions" icon="🔐" />

              <SidebarItem to="/departments" label="Departments" icon="🏢" />
            </SidebarSection>
          )}

          {/* ================================================= */}
          {/* MANAGEMENT */}
          {/* ================================================= */}

          {(canViewEmployees || canCreateEmployees) && (
            <SidebarSection title="MANAGEMENT">
              <button
                type="button"
                onClick={() => setOpenManagement((value) => !value)}
                className="mb-1 flex w-full items-center justify-between rounded-xl px-4 py-3 text-sm font-medium text-gray-600 hover:bg-gray-100"
              >
                <span className="flex items-center gap-3">
                  <span className="text-lg">👥</span>
                  Employees
                </span>

                <span>{openManagement ? "⌃" : "⌄"}</span>
              </button>

              {openManagement && (
                <div className="ml-4 space-y-1 border-l pl-3">
                  {canViewEmployees && (
                    <SidebarItem
                      to="/employees"
                      label="All Employees"
                      icon="•"
                    />
                  )}

                  {canCreateEmployees && (
                    <SidebarItem
                      to="/employees/create"
                      label="Add Employee"
                      icon="•"
                    />
                  )}
                </div>
              )}
            </SidebarSection>
          )}

          {/* ================================================= */}
          {/* HR */}
          {/* ================================================= */}

          {(canApplyLeave || canApproveLeave) && (
            <SidebarSection title="HR">
              <button
                type="button"
                onClick={() => setOpenHR((value) => !value)}
                className="mb-1 flex w-full items-center justify-between rounded-xl px-4 py-3 text-sm font-medium text-gray-600 hover:bg-gray-100"
              >
                <span className="flex items-center gap-3">
                  <span className="text-lg">📅</span>
                  Leave Management
                </span>

                <span>{openHR ? "⌃" : "⌄"}</span>
              </button>

              {openHR && (
                <div className="ml-4 space-y-1 border-l pl-3">
                  {canApplyLeave && (
                    <SidebarItem
                      to="/leaves/apply"
                      label="Apply Leave"
                      icon="•"
                    />
                  )}

                  {canApproveLeave && (
                    <SidebarItem
                      to="/leaves/approvals"
                      label="Leave Approvals"
                      icon="•"
                    />
                  )}

                  <SidebarItem to="/leaves" label="Leave History" icon="•" />
                </div>
              )}

              <SidebarItem to="/attendance" label="Attendance" icon="⏰" />
            </SidebarSection>
          )}

          {/* ================================================= */}
          {/* PAYROLL */}
          {/* ================================================= */}

          {(canViewPayroll || canCreatePayroll) && (
            <SidebarSection title="FINANCE">
              <SidebarItem to="/payroll" label="Payroll" icon="💰" />

              {canCreatePayroll && (
                <SidebarItem
                  to="/payroll/create"
                  label="Create Payroll"
                  icon="➕"
                />
              )}
            </SidebarSection>
          )}

          {/* ================================================= */}
          {/* REPORTS */}
          {/* ================================================= */}

          {canViewReports && (
            <SidebarSection title="REPORTS">
              <button
                type="button"
                onClick={() => setOpenReports((value) => !value)}
                className="mb-1 flex w-full items-center justify-between rounded-xl px-4 py-3 text-sm font-medium text-gray-600 hover:bg-gray-100"
              >
                <span className="flex items-center gap-3">
                  <span className="text-lg">📊</span>
                  Reports
                </span>

                <span>{openReports ? "⌃" : "⌄"}</span>
              </button>

              {openReports && (
                <div className="ml-4 space-y-1 border-l pl-3">
                  <SidebarItem
                    to="/reports/employees"
                    label="Employee Reports"
                    icon="•"
                  />

                  <SidebarItem
                    to="/reports/attendance"
                    label="Attendance Reports"
                    icon="•"
                  />

                  <SidebarItem
                    to="/reports/payroll"
                    label="Payroll Reports"
                    icon="•"
                  />
                </div>
              )}
            </SidebarSection>
          )}
        </nav>

        {/* ================================================= */}
        {/* LOGOUT */}
        {/* ================================================= */}

        <div className="border-t p-4">
          <button
            type="button"
            onClick={logout}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-red-600 transition hover:bg-red-50"
          >
            <span className="text-lg">🚪</span>
            Logout
          </button>
        </div>
      </aside>
    </>
  );
            </nav>
        </aside>
    );

/**
 * =========================================================
 * Sidebar Section
 * =========================================================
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

export default Sidebar;
