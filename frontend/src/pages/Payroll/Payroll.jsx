import { useEffect, useState } from "react";
import { Wallet, RefreshCw, Loader2, Eye, CalendarDays } from "lucide-react";
import { useNavigate } from "react-router-dom";
import api from "../../api/api";

const Payroll = () => {
  const navigate = useNavigate();

  const [payrolls, setPayrolls] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchPayrolls = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/payroll");

      const data = response.data?.data;

      setPayrolls(Array.isArray(data) ? data : data?.payrolls || []);
    } catch (error) {
      console.error("Payroll error:", error);

      setError(error.response?.data?.message || "Unable to load payroll.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPayrolls();
  }, []);

  const statusClass = (status) => {
    switch (status) {
      case "paid":
        return "bg-green-100 text-green-700";

      case "processed":
        return "bg-blue-100 text-blue-700";

      case "draft":
        return "bg-yellow-100 text-yellow-700";

      case "cancelled":
        return "bg-red-100 text-red-700";

      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <div className="text-center">
          <Loader2
            size={32}
            className="mx-auto mb-3 animate-spin text-gray-500"
          />

          <p className="text-sm text-gray-500">Loading payroll...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">My Payroll</h1>

            <p className="mt-1 text-sm text-gray-500">
              View your salary and payroll history.
            </p>
          </div>

          <button
            type="button"
            onClick={fetchPayrolls}
            className="inline-flex items-center gap-2 rounded-lg border bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            <RefreshCw size={16} />
            Refresh
          </button>
        </div>

        {error && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
            {error}
          </div>
        )}

        {payrolls.length === 0 ? (
          <div className="rounded-2xl bg-white p-10 text-center shadow-sm">
            <Wallet size={40} className="mx-auto mb-3 text-gray-300" />

            <p className="font-medium text-gray-600">
              No payroll records found.
            </p>
          </div>
        ) : (
          <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[800px]">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">
                      Period
                    </th>

                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">
                      Gross
                    </th>

                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">
                      Deductions
                    </th>

                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">
                      Net Salary
                    </th>

                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">
                      Status
                    </th>

                    <th className="px-6 py-4 text-right text-xs font-semibold uppercase text-gray-500">
                      Action
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y">
                  {payrolls.map((payroll) => (
                    <tr key={payroll.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <CalendarDays size={16} className="text-gray-400" />

                          <span className="text-sm font-medium text-gray-800">
                            {payroll.month}/{payroll.year}
                          </span>
                        </div>
                      </td>

                      <td className="px-6 py-4 text-sm text-gray-600">
                        ₹{Number(payroll.gross_salary || 0).toLocaleString()}
                      </td>

                      <td className="px-6 py-4 text-sm text-gray-600">
                        ₹{Number(payroll.deductions || 0).toLocaleString()}
                      </td>

                      <td className="px-6 py-4 text-sm font-semibold text-gray-800">
                        ₹{Number(payroll.net_salary || 0).toLocaleString()}
                      </td>

                      <td className="px-6 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-medium ${statusClass(
                            payroll.status,
                          )}`}
                        >
                          {payroll.status}
                        </span>
                      </td>

                      <td className="px-6 py-4 text-right">
                        <button
                          type="button"
                          onClick={() => navigate(`/payroll/${payroll.id}`)}
                          className="inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                        >
                          <Eye size={15} />
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Payroll;
