import { useEffect, useMemo, useState } from "react";
import {
  CalendarDays,
  Plus,
  RefreshCw,
  ArrowLeft,
  Loader2,
  Clock,
  CheckCircle,
  XCircle,
  Eye,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

import DashboardLayout from "../../layouts/DashboardLayout";
import DataTable from "../../components/Commonn/Table";
import api from "../../api/api";

const Leaves = () => {
  const navigate = useNavigate();

  const [requests, setRequests] = useState([]);
  const [balance, setBalance] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchLeaves = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/leaves");

      console.log("Leaves API Response:", response.data);

      const data = response.data?.data;

      setRequests(data?.requests || []);
      setBalance(data?.balance || []);
    } catch (err) {
      console.error("Leaves Error:", err);

      setError(
        err.response?.data?.message || "Unable to load leave information.",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeaves();
  }, []);

  const statusClass = (status) => {
    switch (status) {
      case "approved":
        return "bg-green-100 text-green-700";

      case "rejected":
        return "bg-red-100 text-red-700";

      case "pending":
        return "bg-yellow-100 text-yellow-700";

      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const statusIcon = (status) => {
    if (status === "approved") {
      return <CheckCircle size={14} />;
    }

    if (status === "rejected") {
      return <XCircle size={14} />;
    }

    return <Clock size={14} />;
  };

  const columns = useMemo(
    () => [
      {
        key: "leave_type",
        label: "Leave Type",
        sortable: false,
        render: (request) => (
          <span className="font-medium text-gray-800">
            {request.leave_type?.name || request.leave_type_name || "N/A"}
          </span>
        ),
      },

      {
        key: "start_date",
        label: "From",
        sortable: true,
        render: (request) => (
          <span className="text-gray-600">{request.start_date || "N/A"}</span>
        ),
      },

      {
        key: "end_date",
        label: "To",
        sortable: true,
        render: (request) => (
          <span className="text-gray-600">{request.end_date || "N/A"}</span>
        ),
      },

      {
        key: "days",
        label: "Days",
        sortable: true,
        render: (request) => (
          <span className="text-gray-600">{request.days ?? "N/A"}</span>
        ),
      },

      {
        key: "status",
        label: "Status",
        sortable: true,
        render: (request) => (
          <span
            className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium ${statusClass(
              request.status,
            )}`}
          >
            {statusIcon(request.status)}

            <span className="capitalize">{request.status || "Unknown"}</span>
          </span>
        ),
      },

      {
        key: "actions",
        label: "Actions",
        sortable: false,
        render: (request) => (
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              navigate(`/leaves/${request.id}`);
            }}
            className="inline-flex items-center gap-1 rounded-lg border px-3 py-2 text-xs font-medium text-gray-700 hover:bg-gray-50"
          >
            <Eye size={14} />
            View
          </button>
        ),
      },
    ],
    [navigate],
  );

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex min-h-[400px] items-center justify-center">
          <div className="text-center">
            <Loader2
              size={32}
              className="mx-auto mb-3 animate-spin text-gray-500"
            />

            <p className="text-sm text-gray-500">Loading leaves...</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="mx-auto max-w-7xl">
          {/* Back */}

          <button
            type="button"
            onClick={() => navigate("/profile")}
            className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-gray-900"
          >
            <ArrowLeft size={16} />
            Back to Profile
          </button>

          {/* Header */}

          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">My Leaves</h1>

              <p className="mt-1 text-sm text-gray-500">
                Apply for leave and track your leave requests.
              </p>
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={fetchLeaves}
                disabled={loading}
                className="inline-flex items-center gap-2 rounded-lg border bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <RefreshCw
                  size={16}
                  className={loading ? "animate-spin" : ""}
                />
                Refresh
              </button>

              <button
                type="button"
                onClick={() => navigate("/leaves/apply")}
                className="inline-flex items-center gap-2 rounded-lg bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-800"
              >
                <Plus size={16} />
                Apply Leave
              </button>
            </div>
          </div>

          {/* Error */}

          {error && (
            <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
              {error}
            </div>
          )}

          {/* Leave Balance */}

          <div className="mb-6">
            <h2 className="mb-3 text-lg font-semibold text-gray-800">
              Leave Balance
            </h2>

            {balance.length === 0 ? (
              <div className="rounded-xl border bg-white p-6 text-sm text-gray-500">
                No leave balance available.
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {balance.map((item) => (
                  <div
                    key={item.leave_type_id || item.id}
                    className="rounded-xl border bg-white p-5 shadow-sm"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100 text-gray-600">
                        <CalendarDays size={20} />
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-gray-800">
                          {item.name}
                        </p>

                        <p className="text-xs text-gray-500">
                          {item.is_paid ? "Paid Leave" : "Unpaid Leave"}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4">
                      <p className="text-2xl font-bold text-gray-800">
                        {item.remaining ?? 0}
                      </p>

                      <p className="text-xs text-gray-500">
                        remaining of {item.days_allowed ?? 0} days
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Leave Requests */}

          <DataTable
            data={requests}
            columns={columns}
            rowKey="id"
            loading={loading}
            error={null}
            searchable={false}
            sortable={false}
            refreshable={true}
            onRefresh={fetchLeaves}
            emptyMessage="No leave requests found."
            title="My Leave Requests"
            description="Recent leave applications."
          />
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Leaves;
