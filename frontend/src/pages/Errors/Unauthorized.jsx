import { Link, useNavigate } from "react-router-dom";
// import { useAuth } from "../../context/AuthContext";
// import { useAuth } from "../../hooks/useAuth";

const Unauthorized = () => {
  const navigate = useNavigate();

  const { user } = useAuth();

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 p-6">
      <div className="w-full max-w-lg rounded-3xl bg-white p-10 text-center shadow-xl">
        {/* Icon */}
        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-red-100 text-5xl">
          🔒
        </div>

        {/* Status */}
        <p className="mt-6 text-sm font-semibold uppercase tracking-wider text-red-500">
          Error 403
        </p>

        {/* Heading */}
        <h1 className="mt-2 text-3xl font-bold text-gray-800">Unauthorized</h1>

        {/* Description */}
        <p className="mt-4 leading-7 text-gray-500">
          You are authenticated, but you do not have permission to access this
          resource.
        </p>

        {/* User */}
        {user && (
          <div className="mt-6 rounded-xl bg-gray-50 p-4">
            <p className="text-sm text-gray-500">Logged in as</p>

            <p className="font-semibold text-gray-800">{user.name}</p>

            <p className="text-sm text-gray-500">{user.email}</p>

            {user.role && (
              <span className="mt-2 inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
                {user.role.name || user.role.slug}
              </span>
            )}
          </div>
        )}

        {/* Actions */}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="rounded-xl border border-gray-200 px-5 py-3 font-medium text-gray-700 transition hover:bg-gray-50"
          >
            Go Back
          </button>

          <Link
            to="/dashboard"
            className="rounded-xl bg-amber-400 px-5 py-3 font-semibold text-gray-800 transition hover:bg-amber-500"
          >
            Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Unauthorized;
