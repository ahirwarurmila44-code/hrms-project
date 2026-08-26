import { useState } from "react";

import { ChevronDown, ChevronRight, LogOut } from "lucide-react";

import { NavLink } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";

import { SIDEBAR_MENU } from "../../config/sidebarMenu";

import { canAccessMenuItem } from "../../utils/menuAccess";

const Sidebar = ({ mobileOpen, setMobileOpen }) => {
  const { user, logout, hasPermission } = useAuth();

  const [openMenus, setOpenMenus] = useState({
    Employees: true,
    Departments: true,
    Designations: true,
    "Leave Management": true,
    Payroll: true,
    Reports: false,
  });

  /*
    |--------------------------------------------------------------------------
    | Mobile Navigation
    |--------------------------------------------------------------------------
    */

  const handleNavigation = () => {
    if (setMobileOpen) {
      setMobileOpen(false);
    }
  };

  /*
    |--------------------------------------------------------------------------
    | Toggle Menu
    |--------------------------------------------------------------------------
    */

  const toggleMenu = (label) => {
    setOpenMenus((previous) => ({
      ...previous,

      [label]: !previous[label],
    }));
  };

  /*
    |--------------------------------------------------------------------------
    | Render Child
    |--------------------------------------------------------------------------
    */

 const renderChild = (item) => {
   if (!canAccessMenuItem(item, hasPermission)) {
     return null;
   }

   return (
     <SidebarLink
       key={`${item.label}-${item.path}`}
       to={item.path}
       label={item.label}
       icon={item.icon}
       end={item.end}
       onClick={handleNavigation}
     />
   );
 };

  /*
    |--------------------------------------------------------------------------
    | Render Menu Item
    |--------------------------------------------------------------------------
    */

  const renderItem = (item) => {
    /*
        |--------------------------------------------------------------------------
        | Normal Link
        |--------------------------------------------------------------------------
        */

    if (!item.children) {
      if (!canAccessMenuItem(item, hasPermission)) {
        return null;
      }

      return (
        <SidebarLink
          key={item.path}
          to={item.path}
          label={item.label}
          icon={item.icon}
          end={item.end}
          onClick={handleNavigation}
        />
      );
    }

    /*
        |--------------------------------------------------------------------------
        | Dropdown
        |--------------------------------------------------------------------------
        */

    const visibleChildren = item.children.filter((child) =>
      canAccessMenuItem(child, hasPermission),
    );

    /*
        |--------------------------------------------------------------------------
        | Hide Parent If No Child Is Accessible
        |--------------------------------------------------------------------------
        */

    if (visibleChildren.length === 0) {
      return null;
    }

    /*
        |--------------------------------------------------------------------------
        | Parent Permission Check
        |--------------------------------------------------------------------------
        |
        | This also respects the parent's
        | permission / permissions configuration.
        |
        */

    if (item.permission || item.permissions?.length) {
      if (!canAccessMenuItem(item, hasPermission)) {
        return null;
      }
    }

    const isOpen = openMenus[item.label] ?? false;

    return (
      <div key={item.label}>
        <SidebarDropdownButton
          icon={item.icon}
          label={item.label}
          open={isOpen}
          onClick={() => toggleMenu(item.label)}
        />

        {isOpen && (
          <div className="ml-4 space-y-1 border-l border-gray-200 pl-3">
            {visibleChildren.map(renderChild)}
          </div>
        )}
      </div>
    );
  };

  return (
    <>
      {/* Overlay */}

      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}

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
        {/* Logo */}

        <div className="flex h-20 items-center justify-between border-b px-5">
          <div className="flex w-full items-center justify-center">
            <div className="flex w-full items-center justify-center rounded-xl bg-amber-400 px-6 py-3">
              <span className="text-xl font-bold text-gray-900">HRMS</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="ml-3 rounded-lg p-2 text-gray-500 hover:bg-gray-100 lg:hidden"
          >
            ✕
          </button>
        </div>

        {/* User */}

        {/* <div className="border-b px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-100 font-bold text-amber-700">
              {user?.name?.charAt(0)?.toUpperCase() || "U"}
            </div>

            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-gray-800">
                {user?.name || "User"}
              </p>

              <p className="truncate text-xs text-gray-500">
                {user?.role?.name || user?.role?.slug || "Employee"}
              </p>
            </div>
          </div>
        </div> */}

        {/* Navigation */}

        <nav className="flex-1 overflow-y-auto px-4 py-5">
          {SIDEBAR_MENU.map((section) => {
            const visibleItems = section.items.filter((item) =>
              canAccessMenuItem(item, hasPermission),
            );

            if (visibleItems.length === 0) {
              return null;
            }

            return (
              <SidebarSection key={section.section} title={section.section}>
                {visibleItems.map(renderItem)}
              </SidebarSection>
            );
          })}
        </nav>

        {/* Logout */}

        <div className="border-t p-4">
          <button
            type="button"
            onClick={logout}
            className="
                            flex w-full
                            items-center gap-3
                            rounded-xl
                            px-4 py-3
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
| Dropdown Button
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
