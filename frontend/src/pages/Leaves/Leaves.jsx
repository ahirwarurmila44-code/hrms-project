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
  ShieldCheck,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

import DashboardLayout from "../../layouts/DashboardLayout";
import DataTable from "../../components/Common/Table";
import api from "../../api/api";
import { useAuth } from "../../context/AuthContext";

const Leaves = () => {
  const navigate = useNavigate();

  const { hasPermission } = useAuth();

  const [requests, setRequests] = useState([]);
  const [balance, setBalance] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  /*
  |--------------------------------------------------------------------------
  | Fetch Leaves
  |--------------------------------------------------------------------------
  */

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

  /*
  |--------------------------------------------------------------------------
  | Initial Load
  |--------------------------------------------------------------------------
  */

  useEffect(() => {
    fetchLeaves();
  }, []);

  /*
  |--------------------------------------------------------------------------
  | Status Classes
  |--------------------------------------------------------------------------
  */

  const statusClass = (status) => {
    switch (status) {
      case "approved":
        return "bg-green-100/80 text-green-700 border border-green-200";

      case "rejected":
        return "bg-red-100/80 text-red-700 border border-red-200";

      case "pending":
        return "bg-yellow-100/80 text-yellow-700 border border-yellow-200";

      default:
        return "bg-gray-100/80 text-gray-700 border border-gray-200";
    }
  };

  /*
  |--------------------------------------------------------------------------
  | Status Icon
  |--------------------------------------------------------------------------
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

  /*
  |--------------------------------------------------------------------------
  | Table Columns
  |--------------------------------------------------------------------------
  */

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
            className={`
              inline-flex
              items-center
              gap-1
              rounded-full
              px-3
              py-1
              text-xs
              font-medium
              ${statusClass(request.status)}
            `}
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
            className="
              inline-flex
              items-center
              gap-1
              rounded-lg
              border
              border-slate-200
              bg-white/70
              px-3
              py-2
              text-xs
              font-medium
              text-gray-700
              shadow-sm
              transition
              hover:border-slate-300
              hover:bg-white
              hover:shadow-md
            "
          >
            <Eye size={14} />
            View
          </button>
        ),
      },
    ],
    [navigate],
  );

  /*
  |--------------------------------------------------------------------------
  | Loading State
  |--------------------------------------------------------------------------
  */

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

  /*
  |--------------------------------------------------------------------------
  | Page
  |--------------------------------------------------------------------------
  */

  return (
    <DashboardLayout>
      <div
        className="
          min-h-screen
          bg-gradient-to-br
          from-slate-50
          via-blue-50/20
          to-violet-50/20
          p-4
          sm:p-6
          lg:p-8
        "
      >
        <div className="mx-auto max-w-7xl">
          {/* ==============================================================
              Back Button
          ============================================================== */}

          <button
            type="button"
            onClick={() => navigate("/profile")}
            className="
              mb-5
              inline-flex
              items-center
              gap-2
              text-sm
              font-medium
              text-gray-600
              transition
              hover:text-gray-900
            "
          >
            <ArrowLeft size={16} />
            Back to Profile
          </button>

          {/* ==============================================================
              Header
          ============================================================== */}

          <div
            className="
              mb-7
              flex
              flex-col
              justify-between
              gap-5
              sm:flex-row
              sm:items-center
            "
          >
            <div>
              <div className="mb-2 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-amber-500" />

                <span
                  className="
                    text-xs
                    font-semibold
                    uppercase
                    tracking-[0.14em]
                    text-slate-500
                  "
                >
                  Leave Management
                </span>
              </div>

              <h1
                className="
                  text-2xl
                  font-bold
                  tracking-tight
                  text-slate-950
                  sm:text-3xl
                "
              >
                My Leaves
              </h1>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                Apply for leave and track your leave requests.
              </p>
            </div>

            {/* ============================================================
                Header Actions
            ============================================================ */}

            <div className="flex flex-wrap gap-3">
              {/* ----------------------------------------------------------
                  Refresh
              ---------------------------------------------------------- */}

              <button
                type="button"
                onClick={fetchLeaves}
                disabled={loading}
                className="
                  inline-flex
                  items-center
                  gap-2
                  rounded-xl
                  border
                  border-slate-200
                  bg-white/70
                  px-4
                  py-2.5
                  text-sm
                  font-semibold
                  text-slate-700
                  shadow-sm
                  backdrop-blur
                  transition-all
                  hover:border-slate-300
                  hover:bg-white
                  hover:shadow-md
                  disabled:cursor-not-allowed
                  disabled:opacity-60
                "
              >
                <RefreshCw
                  size={16}
                  className={loading ? "animate-spin" : ""}
                />
                Refresh
              </button>

              {/* ----------------------------------------------------------
                  Approve Leaves
              ---------------------------------------------------------- */}

              {hasPermission?.("leave.approve") && (
                <button
                  type="button"
                  onClick={() => navigate("/leaves/approvals")}
                  className="
                    inline-flex
                    items-center
                    gap-2
                    rounded-xl
                    border
                    border-amber-300/80
                    bg-amber-50/70
                    px-4
                    py-2.5
                    text-sm
                    font-semibold
                    text-amber-700
                    shadow-sm
                    backdrop-blur
                    transition-all
                    hover:border-amber-400
                    hover:bg-amber-100
                    hover:shadow-md
                  "
                >
                  <ShieldCheck size={16} />
                  Approve Leaves
                </button>
              )}

              {/* ----------------------------------------------------------
                  Apply Leave
              ---------------------------------------------------------- */}

              <button
                type="button"
                onClick={() => navigate("/leaves/apply")}
                className="
                  inline-flex
                  items-center
                  gap-2
                  rounded-xl
                  bg-slate-900
                  px-4
                  py-2.5
                  text-sm
                  font-semibold
                  text-white
                  shadow-sm
                  transition-all
                  hover:bg-slate-800
                  hover:shadow-md
                "
              >
                <Plus size={16} />
                Apply Leave
              </button>
            </div>
          </div>

          {/* ==============================================================
              Error
          ============================================================== */}

          {error && (
            <div
              className="
                mb-6
                rounded-2xl
                border
                border-red-200
                bg-red-50/80
                p-4
                text-sm
                text-red-600
                shadow-sm
                backdrop-blur
              "
            >
              {error}
            </div>
          )}

          {/* ==============================================================
              Leave Balance
          ============================================================== */}

          <section className="mb-8">
            <div className="mb-4">
              <h2 className="text-lg font-bold tracking-tight text-slate-900">
                Leave Balance
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Your available leave balance for the current year.
              </p>
            </div>

            {balance.length === 0 ? (
              <div
                className="
                  rounded-2xl
                  border
                  border-amber-300/70
                  bg-white/40
                  p-6
                  text-sm
                  text-gray-500
                  shadow-lg
                  shadow-slate-900/5
                  backdrop-blur-xl
                "
              >
                No leave balance available.
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {balance.map((item) => (
                  <div
                    key={item.leave_type_id || item.id}
                    className="
                      group
                      relative
                      overflow-hidden
                      rounded-2xl
                      border
                      border-amber-300/70
                      bg-white/40
                      p-5
                      shadow-lg
                      shadow-slate-900/5
                      backdrop-blur-xl
                      transition-all
                      duration-300
                      hover:-translate-y-1
                      hover:border-amber-400
                      hover:bg-white/50
                      hover:shadow-xl
                      hover:shadow-amber-200/40
                    "
                  >
                    {/* Decorative glow */}

                    <div
                      className="
                        pointer-events-none
                        absolute
                        -right-10
                        -top-10
                        h-28
                        w-28
                        rounded-full
                        bg-amber-400
                        opacity-[0.05]
                        blur-2xl
                        transition-all
                        duration-300
                        group-hover:opacity-[0.12]
                      "
                    />

                    <div className="relative">
                      {/* Card Header */}

                      <div className="flex items-center gap-3">
                        <div
                          className="
                            flex
                            h-11
                            w-11
                            items-center
                            justify-center
                            rounded-xl
                            bg-amber-100/70
                            text-amber-600
                            shadow-sm
                            ring-1
                            ring-inset
                            ring-white/60
                            transition-all
                            duration-300
                            group-hover:scale-105
                          "
                        >
                          <CalendarDays size={20} />
                        </div>

                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-gray-800">
                            {item.name || "Leave"}
                          </p>

                          <p className="mt-0.5 text-xs text-gray-500">
                            {item.is_paid ? "Paid Leave" : "Unpaid Leave"}
                          </p>
                        </div>
                      </div>

                      {/* Balance */}

                      <div className="mt-5">
                        <p className="text-3xl font-bold tracking-tight text-slate-950">
                          {item.remaining ?? 0}
                        </p>

                        <p className="mt-1 text-xs text-gray-500">
                          remaining of{" "}
                          <span className="font-semibold text-gray-700">
                            {item.days_allowed ?? 0}
                          </span>{" "}
                          days
                        </p>
                      </div>
                    </div>

                    {/* Bottom Accent */}

                    <div
                      className="
                        absolute
                        bottom-0
                        left-0
                        h-[3px]
                        w-full
                        origin-left
                        scale-x-0
                        bg-amber-500
                        transition-transform
                        duration-300
                        group-hover:scale-x-100
                      "
                    />
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* ==============================================================
              Leave Requests
          ============================================================== */}

          <section>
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
          </section>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Leaves;
