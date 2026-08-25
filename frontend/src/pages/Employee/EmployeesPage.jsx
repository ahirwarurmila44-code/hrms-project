import { Link } from "react-router-dom";

const EmployeesPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Employees</h1>

            <p className="mt-1 text-sm text-gray-500">
              Manage organization employees
            </p>
          </div>

          <Link
            to="/employees/create"
            className="rounded-lg bg-amber-400 px-4 py-2 text-sm font-semibold text-white hover:bg-amber-500"
          >
            Add Employee
          </Link>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-sm">
          <p className="text-gray-600">
            Employee management will be implemented here.
          </p>
        </div>
      </div>
    </div>
  );
};

export default EmployeesPage;
    