const PendingLeavesPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Pending Leaves</h1>

          <p className="mt-1 text-sm text-gray-500">
            Review and approve employee leave requests
          </p>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-sm">
          <p className="text-gray-600">
            Pending leave requests will appear here.
          </p>
        </div>
      </div>
    </div>
  );
};

export default PendingLeavesPage;
