const DashboardHeader = ({ title, description, user }) => {
  return (
    <div className="mb-8">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">{title}</h1>

          <p className="mt-1 text-gray-500">{description}</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-amber-100 font-bold text-amber-600">
            {user?.name?.charAt(0)?.toUpperCase()}
          </div>

          <div>
            <p className="text-sm font-semibold text-gray-800">{user?.name}</p>

            <p className="text-xs text-gray-500">
              {user?.role?.name || user?.role?.slug}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardHeader;
