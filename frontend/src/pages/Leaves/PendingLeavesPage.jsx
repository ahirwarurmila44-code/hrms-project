import { useEffect, useState } from "react";
import {
  CalendarDays,
  RefreshCw,
  Loader2,
  CheckCircle,
  XCircle,
  Clock,
  Eye,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import api from "../../api/api";

const PendingLeavesPage = () => {
  const navigate = useNavigate();

  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [processingId, setProcessingId] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchLeaves();
  }, []);

  /**
   * Fetch leave requests
   */
  const fetchLeaves = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/leaves");

      console.log("Leave API Response:", response.data);

      const data = response.data?.data;

      setRequests(data?.requests || []);
    } catch (err) {
      console.error("Fetch leaves error:", err);

      setError(err.response?.data?.message || "Unable to load leave requests.");
    } finally {
      setLoading(false);
    }
  };

  /**
   * Update leave status
   */
  const updateStatus = async (leaveId, status) => {
    try {
      setProcessingId(leaveId);
      setError("");

      await api.patch(`/leaves/${leaveId}/status`, {
        status,
      });

      // Refresh list after update
      await fetchLeaves();
    } catch (err) {
      console.error("Status update error:", err);

      setError(err.response?.data?.message || "Unable to update leave status.");
    } finally {
      setProcessingId(null);
    }
  };

  /**
   * Status badge
   */
  const statusClass = (status) => {
    switch (status) {
      case "approved":
        return "bg-green-100 text-green-700";

      case "rejected":
        return "bg-red-100 text-red-700";

      case "pending":
        return "bg-yellow-100 text-yellow-700";

      case "cancelled":
        return "bg-gray-100 text-gray-700";

      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  /**
   * Status icon
   */
  const statusIcon = (status) => {
    if (status === "approved") {
      return <CheckCircle size={14} />;
    }

    if (status === "rejected") {
      return <XCircle size={14} />;
    }

    return <Clock size={14} />;
  };

  /**
   * Loading
   */
  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <div className="text-center">
          <Loader2
            size={32}
            className="mx-auto mb-3 animate-spin text-gray-500"
          />

          <p className="text-sm text-gray-500">Loading leave requests...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">
              Leave Management
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Review and manage employee leave requests.
            </p>
          </div>

          <button
            type="button"
            onClick={fetchLeaves}
            className="inline-flex items-center justify-center gap-2 rounded-lg border bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            <RefreshCw size={16} />
            Refresh
          </button>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
            {error}
          </div>
        )}

        {/* Leave Requests */}
        <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
          <div className="border-b p-6">
            <h2 className="font-semibold text-gray-800">Leave Requests</h2>

            <p className="mt-1 text-xs text-gray-500">
              Review pending employee leave applications.
            </p>
          </div>

          {requests.length === 0 ? (
            <div className="p-10 text-center">
              <CalendarDays size={40} className="mx-auto mb-3 text-gray-300" />

              <p className="text-sm font-medium text-gray-600">
                No leave requests found.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1000px]">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">
                      Employee
                    </th>

                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">
                      Leave Type
                    </th>

                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">
                      Start Date
                    </th>

                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">
                      End Date
                    </th>

                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">
                      Days
                    </th>

                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">
                      Status
                    </th>

                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-gray-500">
                      Action
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y">
                  {requests.map((request) => (
                    <tr key={request.id} className="hover:bg-gray-50">
                      {/* Employee */}
                      <td className="px-6 py-4">
                        <div className="text-sm font-medium text-gray-800">
                          {request.employee?.first_name
                            ? `${request.employee.first_name} ${
                                request.employee.last_name || ""
                              }`
                            : "N/A"}
                        </div>

                        <div className="text-xs text-gray-500">
                          {request.employee?.employee_code || ""}
                        </div>
                      </td>

                      {/* Leave Type */}
                      <td className="px-6 py-4">
                        <div className="text-sm font-medium text-gray-800">
                          {request.leave_type_name || "N/A"}
                        </div>

                        <div className="text-xs text-gray-500">
                          {request.leave_type_details?.code || ""}
                        </div>
                      </td>

                      {/* Start Date */}
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {request.start_date || "N/A"}
                      </td>

                      {/* End Date */}
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {request.end_date || "N/A"}
                      </td>

                      {/* Days */}
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {request.days ?? 0}
                      </td>

                      {/* Status */}
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium ${statusClass(
                            request.status,
                          )}`}
                        >
                          {statusIcon(request.status)}

                          {request.status}
                        </span>
                      </td>

                      {/* Action */}
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          {/* View */}
                          <button
                            type="button"
                            onClick={() => navigate(`/leaves/${request.id}`)}
                            className="inline-flex items-center gap-1 rounded-lg border border-gray-300 bg-white px-3 py-2 text-xs font-medium text-gray-700 hover:bg-gray-50"
                          >
                            <Eye size={14} />
                            View
                          </button>

                          {/* Approve / Reject */}
                          {request.status === "pending" && (
                            <>
                              <button
                                type="button"
                                disabled={processingId === request.id}
                                onClick={() =>
                                  updateStatus(request.id, "approved")
                                }
                                className="inline-flex items-center gap-1 rounded-lg bg-green-600 px-3 py-2 text-xs font-medium text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
                              >
                                {processingId === request.id ? (
                                  <Loader2 size={14} className="animate-spin" />
                                ) : (
                                  <CheckCircle size={14} />
                                )}
                                Approve
                              </button>

                              <button
                                type="button"
                                disabled={processingId === request.id}
                                onClick={() =>
                                  updateStatus(request.id, "rejected")
                                }
                                className="inline-flex items-center gap-1 rounded-lg bg-red-600 px-3 py-2 text-xs font-medium text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                              >
                                {processingId === request.id ? (
                                  <Loader2 size={14} className="animate-spin" />
                                ) : (
                                  <XCircle size={14} />
                                )}
                                Reject
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PendingLeavesPage;
