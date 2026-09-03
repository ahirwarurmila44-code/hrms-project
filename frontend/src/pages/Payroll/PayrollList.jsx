import { useEffect, useState } from "react";
import {
  ArrowLeft,
  Eye,
  Pencil,
  Plus,
  RefreshCw,
  Search,
  Wallet,
  Loader2,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import api from "../../api/api";

const PayrollList = () => {
  const navigate = useNavigate();

  const [payrolls, setPayrolls] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    fetchPayrolls();
  }, []);

  const fetchPayrolls = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/admin/payroll");

      const data = response.data?.data;

      if (Array.isArray(data)) {
        setPayrolls(data);
      } else if (Array.isArray(data?.data)) {
        setPayrolls(data.data);
      } else if (Array.isArray(data?.payrolls)) {
        setPayrolls(data.payrolls);
      } else {
        setPayrolls([]);
      }
    } catch (err) {
      console.error("Payroll list error:", err);

      setError(
        err.response?.data?.message || "Failed to load payroll records.",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = async () => {
    try {
      setRefreshing(true);
      await fetchPayrolls();
    } finally {
      setRefreshing(false);
    }
  };

  const formatMonth = (month) => {
    const months = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];

    return months[Number(month) - 1] || "N/A";
  };

  const formatCurrency = (value) => {
    return `₹${Number(value || 0).toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  };

  const getEmployeeName = (payroll) => {
    if (payroll.employee?.name) {
      return payroll.employee.name;
    }

    const name = [payroll.employee?.first_name, payroll.employee?.last_name]
      .filter(Boolean)
      .join(" ");

    return name || "Employee";
  };

  const getStatusClasses = (status) => {
    switch (status) {
      case "paid":
        return "bg-green-100 text-green-700";

      case "processed":
        return "bg-blue-100 text-blue-700";

      case "cancelled":
        return "bg-red-100 text-red-700";

      default:
        return "bg-yellow-100 text-yellow-700";
    }
  };

  const filteredPayrolls = payrolls.filter((payroll) => {
    const employeeName = getEmployeeName(payroll).toLowerCase();

    const employeeCode = payroll.employee?.employee_code?.toLowerCase() || "";

    const month = formatMonth(payroll.month).toLowerCase();

    const searchValue = search.toLowerCase();

    return (
      employeeName.includes(searchValue) ||
      employeeCode.includes(searchValue) ||
      month.includes(searchValue) ||
      String(payroll.year || "").includes(searchValue) ||
      String(payroll.status || "").includes(searchValue)
    );
  });

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <Wallet size={26} className="text-blue-600" />

              <h1 className="text-2xl font-bold text-gray-900">
                Payroll Management
              </h1>
            </div>

            <p className="mt-1 text-sm text-gray-500">
              Manage employee payroll records and salary payments.
            </p>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={handleRefresh}
              disabled={refreshing}
              className="flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-60"
            >
              <RefreshCw
                size={17}
                className={refreshing ? "animate-spin" : ""}
              />
              Refresh
            </button>

            <button
              type="button"
              onClick={() => navigate("/payroll/create")}
              className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
            >
              <Plus size={18} />
              Create Payroll
            </button>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-5 flex items-center justify-between rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            <span>{error}</span>

            <button onClick={fetchPayrolls} className="font-medium underline">
              Retry
            </button>
          </div>
        )}

        {/* Search */}
        <div className="mb-5 rounded-xl border bg-white p-4 shadow-sm">
          <div className="relative max-w-md">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              placeholder="Search employee, code, month..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-lg border border-gray-300 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>
        </div>

        {/* Loading */}
        {loading ? (
          <div className="flex min-h-[300px] items-center justify-center rounded-xl border bg-white">
            <div className="flex items-center gap-2 text-gray-600">
              <Loader2 size={22} className="animate-spin" />
              Loading payroll...
            </div>
          </div>
        ) : (
          <div className="overflow-hidden rounded-xl border bg-white shadow-sm">
            {/* Desktop Table */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full text-left">
                <thead className="border-b bg-gray-50">
                  <tr>
                    <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-gray-500">
                      Employee
                    </th>

                    <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-gray-500">
                      Period
                    </th>

                    <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-gray-500">
                      Basic Salary
                    </th>

                    <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-gray-500">
                      Gross
                    </th>

                    <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-gray-500">
                      Net Salary
                    </th>

                    <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-gray-500">
                      Status
                    </th>

                    <th className="px-5 py-4 text-right text-xs font-semibold uppercase tracking-wide text-gray-500">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y">
                  {filteredPayrolls.length === 0 ? (
                    <tr>
                      <td colSpan="7" className="px-5 py-12 text-center">
                        <Wallet
                          size={40}
                          className="mx-auto mb-3 text-gray-300"
                        />

                        <p className="font-medium text-gray-700">
                          No payroll records found
                        </p>

                        <p className="mt-1 text-sm text-gray-500">
                          Try changing your search or create a new payroll.
                        </p>
                      </td>
                    </tr>
                  ) : (
                    filteredPayrolls.map((payroll) => (
                      <tr key={payroll.id} className="hover:bg-gray-50">
                        <td className="px-5 py-4">
                          <div className="font-medium text-gray-900">
                            {getEmployeeName(payroll)}
                          </div>

                          {payroll.employee?.employee_code && (
                            <div className="mt-1 text-xs text-gray-500">
                              {payroll.employee.employee_code}
                            </div>
                          )}
                        </td>

                        <td className="px-5 py-4 text-sm text-gray-700">
                          {formatMonth(payroll.month)} {payroll.year}
                        </td>

                        <td className="px-5 py-4 text-sm text-gray-700">
                          {formatCurrency(payroll.basic_salary)}
                        </td>

                        <td className="px-5 py-4 text-sm font-medium text-gray-700">
                          {formatCurrency(payroll.gross_salary)}
                        </td>

                        <td className="px-5 py-4 text-sm font-semibold text-green-600">
                          {formatCurrency(payroll.net_salary)}
                        </td>

                        <td className="px-5 py-4">
                          <span
                            className={`inline-flex rounded-full px-3 py-1 text-xs font-medium capitalize ${getStatusClasses(
                              payroll.status,
                            )}`}
                          >
                            {payroll.status || "draft"}
                          </span>
                        </td>

                        <td className="px-5 py-4">
                          <div className="flex justify-end gap-2">
                            <button
                              type="button"
                              title="View"
                              onClick={() => navigate(`/payroll/${payroll.id}`)}
                              className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-gray-100"
                            >
                              <Eye size={17} />
                            </button>

                            <button
                              type="button"
                              title="Edit"
                              onClick={() =>
                                navigate(`/payroll/${payroll.id}/edit`)
                              }
                              className="rounded-lg border border-gray-200 p-2 text-blue-600 hover:bg-blue-50"
                            >
                              <Pencil size={17} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards */}
            <div className="space-y-4 p-4 md:hidden">
              {filteredPayrolls.length === 0 ? (
                <div className="py-10 text-center">
                  <Wallet size={40} className="mx-auto mb-3 text-gray-300" />

                  <p className="font-medium text-gray-700">
                    No payroll records found
                  </p>
                </div>
              ) : (
                filteredPayrolls.map((payroll) => (
                  <div key={payroll.id} className="rounded-xl border p-4">
                    <div className="mb-3 flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold text-gray-900">
                          {getEmployeeName(payroll)}
                        </h3>

                        {payroll.employee?.employee_code && (
                          <p className="text-xs text-gray-500">
                            {payroll.employee.employee_code}
                          </p>
                        )}
                      </div>

                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${getStatusClasses(
                          payroll.status,
                        )}`}
                      >
                        {payroll.status || "draft"}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div>
                        <p className="text-gray-500">Period</p>

                        <p className="font-medium text-gray-900">
                          {formatMonth(payroll.month)} {payroll.year}
                        </p>
                      </div>

                      <div>
                        <p className="text-gray-500">Basic</p>

                        <p className="font-medium text-gray-900">
                          {formatCurrency(payroll.basic_salary)}
                        </p>
                      </div>

                      <div>
                        <p className="text-gray-500">Gross</p>

                        <p className="font-medium text-gray-900">
                          {formatCurrency(payroll.gross_salary)}
                        </p>
                      </div>

                      <div>
                        <p className="text-gray-500">Net</p>

                        <p className="font-semibold text-green-600">
                          {formatCurrency(payroll.net_salary)}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 flex gap-2 border-t pt-3">
                      <button
                        type="button"
                        onClick={() => navigate(`/payroll/${payroll.id}`)}
                        className="flex flex-1 items-center justify-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                      >
                        <Eye size={16} />
                        View
                      </button>

                      <button
                        type="button"
                        onClick={() => navigate(`/payroll/${payroll.id}/edit`)}
                        className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-blue-600 px-3 py-2 text-sm font-medium text-white hover:bg-blue-700"
                      >
                        <Pencil size={16} />
                        Edit
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PayrollList;
