// import { useAuth } from "../../context/AuthContext";
import { useAuth } from "../../context/AuthContext";

const Topbar = ({ onMenuClick }) => {
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-gray-200 bg-white px-4 md:px-6">
      {/* Left */}

      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={onMenuClick}
          className="rounded-xl p-2 text-gray-600 hover:bg-gray-100 lg:hidden"
        >
          ☰
        </button>

        <div>
          <p className="text-sm text-gray-400">Welcome back</p>

          <p className="font-semibold text-gray-800">{user?.name}</p>
        </div>
      </div>

      {/* Right */}

      <div className="flex items-center gap-3">
        {/* Notification */}

        <button
          type="button"
          className="relative rounded-xl p-3 text-gray-500 hover:bg-gray-100"
        >
          🔔
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
        </button>

        {/* Profile */}

        <div className="hidden items-center gap-3 border-l pl-4 sm:flex">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-100 font-bold text-amber-600">
            {user?.name?.charAt(0)?.toUpperCase()}
          </div>

          <div>
            <p className="text-sm font-semibold text-gray-800">{user?.name}</p>

            <p className="text-xs text-gray-400">
              {user?.role?.name || user?.role?.slug}
            </p>
          </div>
        </div>

        {/* Logout */}

        <button
          type="button"
          onClick={logout}
          className="hidden rounded-xl px-3 py-2 text-sm font-medium text-red-500 hover:bg-red-50 md:block"
        >
          Logout
        </button>
      </div>
    </header>
  );
};

export default Topbar;
