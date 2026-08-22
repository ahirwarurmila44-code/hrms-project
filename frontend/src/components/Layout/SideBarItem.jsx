import { NavLink } from "react-router-dom";

const SidebarItem = ({ to, label, icon, end = false }) => {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        `group flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
          isActive
            ? "bg-amber-400 text-gray-900 shadow-sm"
            : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
        }`
      }
    >
      <span className="flex w-6 justify-center text-lg">{icon}</span>

      <span>{label}</span>
    </NavLink>
  );
};

export default SidebarItem;
