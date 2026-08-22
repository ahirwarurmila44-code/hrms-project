import { useEffect, useState } from "react";
// import { useAuth } from "../../context/AuthContext";
import { useAuth } from "../../hooks/useAuth";
import api from "../../api/api";

const Employees = () => {
  const { user, hasPermission, hasAnyPermission } = useAuth();

  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  /**
   * ---------------------------------------------------------
   * Load Employees
   * ---------------------------------------------------------
   */
  const loadEmployees = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/employees");

      const data = response?.data?.data;

      if (Array.isArray(data)) {
        setEmployees(data);
      } else if (Array.isArray(data?.data)) {
        setEmployees(data.data);
      } else {
        setEmployees([]);
      }
    } catch (error) {
      console.error("Employee loading error:", error);

      setError(error?.response?.data?.message || "Unable to load employees.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (hasPermission("employees.view")) {
      loadEmployees();
    } else {
      setLoading(false);
    }
  }, [user]);

  /**
   * ---------------------------------------------------------
   * Delete Employee
   * ---------------------------------------------------------
   */
  const handleDelete = async (employeeId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this employee?",
    );

    if (!confirmed) {
      return;
    }

    try {
      await api.delete(`/employees/${employeeId}`);

      setEmployees((previous) =>
        previous.filter((employee) => employee.id !== employeeId),
      );
    } catch (error) {
      console.error("Employee deletion error:", error);

      alert(error?.response?.data?.message || "Unable to delete employee.");
    }
  };

  /**
   * ---------------------------------------------------------
   * Permission Check
   * ---------------------------------------------------------
   */
  if (!hasPermission("employees.view")) {
    return (
      <div className="min-h-[400px] bg-gray-50 p-6">
        <div className="mx-auto max-w-4xl rounded-2xl bg-white p-10 text-center shadow">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-red-100 text-2xl">
            🔒
          </div>

          <h1 className="text-2xl font-bold text-gray-800">Access Denied</h1>

          <p className="mt-2 text-gray-500">
            You do not have permission to view employees.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="mx-auto max-w-7xl">
        {/* ================================================= */}
        {/* HEADER */}
        {/* ================================================= */}

        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Employees</h1>

            <p className="mt-1 text-gray-500">Manage HRMS employees.</p>
          </div>

          {/* Create Permission */}
          {hasPermission("employees.create") && (
            <button
              type="button"
              className="rounded-xl bg-amber-400 px-5 py-3 font-semibold text-gray-800 transition hover:bg-amber-500"
            >
              + Add Employee
            </button>
          )}
        </div>

        {/* ================================================= */}
        {/* ERROR */}
        {/* ================================================= */}

        {error && (
          <div className="mb-5 rounded-xl bg-red-50 p-4 text-red-600">
            {error}
          </div>
        )}

        {/* ================================================= */}
        {/* LOADING */}
        {/* ================================================= */}

        {loading ? (
          <div className="rounded-2xl bg-white p-10 text-center shadow">
            <p className="text-gray-500">Loading employees...</p>
          </div>
        ) : (
          <div className="overflow-hidden rounded-2xl bg-white shadow">
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                      ID
                    </th>

                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                      Employee
                    </th>

                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                      Email
                    </th>

                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                      Phone
                    </th>

                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                      Status
                    </th>

                    <th className="px-6 py-4 text-right text-sm font-semibold text-gray-600">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y">
                  {employees.length === 0 ? (
                    <tr>
                      <td
                        colSpan="6"
                        className="px-6 py-10 text-center text-gray-500"
                      >
                        No employees found.
                      </td>
                    </tr>
                  ) : (
                    employees.map((employee) => (
                      <tr key={employee.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4">{employee.id}</td>

                        <td className="px-6 py-4 font-medium text-gray-800">
                          {employee.name || employee.first_name || "N/A"}
                        </td>

                        <td className="px-6 py-4 text-gray-600">
                          {employee.email || "N/A"}
                        </td>

                        <td className="px-6 py-4 text-gray-600">
                          {employee.phone || "N/A"}
                        </td>

                        <td className="px-6 py-4">
                          <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
                            Active
                          </span>
                        </td>

                        <td className="px-6 py-4">
                          <div className="flex justify-end gap-2">
                            {hasPermission("employees.update") && (
                              <button
                                type="button"
                                className="rounded-lg bg-blue-50 px-3 py-2 text-sm font-medium text-blue-600 hover:bg-blue-100"
                              >
                                Edit
                              </button>
                            )}

                            {hasPermission("employees.delete") && (
                              <button
                                type="button"
                                onClick={() => handleDelete(employee.id)}
                                className="rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-100"
                              >
                                Delete
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Employees;
