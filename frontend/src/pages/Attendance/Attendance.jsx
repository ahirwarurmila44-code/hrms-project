import { useEffect, useState } from "react";
import {
  Clock3,
  CalendarDays,
  CheckCircle,
  LogIn,
  LogOut,
  ArrowLeft,
  Loader2,
  RefreshCw,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import api from "../../api/api";
import DataTable from "../../components/Commonn/Table";

const Attendance = () => {
  const navigate = useNavigate();

  const [today, setToday] = useState(null);
  const [attendances, setAttendances] = useState([]);

  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    fetchAttendance();
  }, []);

  /**
   * Fetch attendance records
   */
  const fetchAttendance = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/attendance");

      setToday(response.data?.today || null);

      setAttendances(
        Array.isArray(response.data?.attendances)
          ? response.data.attendances
          : []
      );
    } catch (err) {
      console.error("Attendance fetch error:", err);

      setError(
        err.response?.data?.message ||
          "Unable to load attendance."
      );
    } finally {
      setLoading(false);
    }
  };

  /**
   * Check In
   */
  const checkIn = async () => {
    try {
      setActionLoading(true);
      setError("");
      setSuccess("");

      const response = await api.post(
        "/attendance/check-in"
      );

      setSuccess(
        response.data?.message ||
          "Attendance checked in successfully."
      );

      await fetchAttendance();
    } catch (err) {
      console.error("Check-in error:", err);

      setError(
        err.response?.data?.message ||
          "Unable to check in."
      );
    } finally {
      setActionLoading(false);
    }
  };

  /**
   * Check Out
   */
  const checkOut = async () => {
    try {
      setActionLoading(true);
      setError("");
      setSuccess("");

      const response = await api.post(
        "/attendance/check-out"
      );

      setSuccess(
        response.data?.message ||
          "Attendance checked out successfully."
      );

      await fetchAttendance();
    } catch (err) {
      console.error("Check-out error:", err);

      setError(
        err.response?.data?.message ||
          "Unable to check out."
      );
    } finally {
      setActionLoading(false);
    }
  };

  /**
   * Format attendance date
   *
   * Backend:
   * attendance_date = YYYY-MM-DD
   */
  const formatDate = (date) => {
    if (!date) {
      return "N/A";
    }

    const parsedDate = new Date(`${date}T00:00:00`);

    if (Number.isNaN(parsedDate.getTime())) {
      return date;
    }

    return parsedDate.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  /**
   * Format time
   *
   * Backend:
   * check_in / check_out = HH:mm:ss
   */
  const formatTime = (time) => {
    if (!time) {
      return "N/A";
    }

    const parts = String(time).split(":");

    if (parts.length < 2) {
      return time;
    }

    const hours = Number(parts[0]);
    const minutes = Number(parts[1]);

    if (
      Number.isNaN(hours) ||
      Number.isNaN(minutes)
    ) {
      return time;
    }

    const date = new Date();

    date.setHours(hours);
    date.setMinutes(minutes);
    date.setSeconds(0);

    return date.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  /**
   * Format status
   */
  const formatStatus = (status) => {
    if (!status) {
      return "N/A";
    }

    return status
      .replace(/_/g, " ")
      .replace(/\b\w/g, (char) =>
        char.toUpperCase()
      );
  };

  /**
   * Attendance status CSS
   */
  const getStatusClass = (status) => {
    switch (status) {
      case "present":
        return "bg-green-100 text-green-700";

      case "absent":
        return "bg-red-100 text-red-700";

      case "late":
        return "bg-yellow-100 text-yellow-700";

      case "half_day":
        return "bg-orange-100 text-orange-700";

      case "leave":
        return "bg-blue-100 text-blue-700";

      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  /**
   * DataTable columns
   */
  const columns = [
    {
      key: "attendance_date",
      label: "Date",
      sortable: false,
      render: (attendance) => (
        <span className="font-medium text-gray-800">
          {formatDate(attendance.attendance_date)}
        </span>
      ),
    },

    {
      key: "check_in",
      label: "Check In",
      sortable: false,
      render: (attendance) => (
        <span className="text-gray-600">
          {formatTime(attendance.check_in)}
        </span>
      ),
    },

    {
      key: "check_out",
      label: "Check Out",
      sortable: false,
      render: (attendance) => (
        <span className="text-gray-600">
          {formatTime(attendance.check_out)}
        </span>
      ),
    },

    {
      key: "status",
      label: "Status",
      sortable: false,
      render: (attendance) => (
        <span
          className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${getStatusClass(
            attendance.status
          )}`}
        >
          {formatStatus(attendance.status)}
        </span>
      ),
    },
  ];

  /**
   * Loading state
   */
  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <div className="text-center">
          <Loader2
            size={32}
            className="mx-auto mb-3 animate-spin text-gray-500"
          />

          <p className="text-sm text-gray-500">
            Loading attendance...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="mx-auto max-w-7xl">

        {/* Back */}
        <button
          type="button"
          onClick={() => navigate("/profile")}
          className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-gray-600 transition hover:text-gray-900"
        >
          <ArrowLeft size={16} />
          Back to Profile
        </button>

        {/* Header */}
        {/* <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

          <div>
            <h1 className="text-2xl font-bold text-gray-800">
              Attendance
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Manage your daily attendance and view attendance history.
            </p>
          </div>

          <button
            type="button"
            onClick={fetchAttendance}
            disabled={loading || actionLoading}
            className="inline-flex items-center justify-center gap-2 rounded-lg border bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <RefreshCw
              size={16}
              className={loading ? "animate-spin" : ""}
            />

            Refresh
          </button>
        </div> */}

        {/* Error */}
        {error && (
          <div className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
            {error}
          </div>
        )}

        {/* Success */}
        {success && (
          <div className="mb-5 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">
            {success}
          </div>
        )}

        {/* Today's Attendance */}
        <div className="mb-6 overflow-hidden rounded-2xl bg-white shadow-sm">

          {/* Header */}
          <div className="border-b p-6">
            <div className="flex items-center gap-3">

              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100 text-gray-600">
                <Clock3 size={20} />
              </div>

              <div>
                <h2 className="font-semibold text-gray-800">
                  Today's Attendance
                </h2>

                <p className="text-xs text-gray-500">
                  {formatDate(
                    new Date().toISOString().split("T")[0]
                  )}
                </p>
              </div>

            </div>
          </div>

          {/* Content */}
          <div className="p-6">

            <div className="grid gap-5 md:grid-cols-3">

              {/* Status */}
              <div className="rounded-xl border bg-gray-50 p-5">
                <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
                  Status
                </p>

                <div className="mt-3">
                  {today ? (
                    <span
                      className={`inline-flex rounded-full px-3 py-1.5 text-sm font-medium ${getStatusClass(
                        today.status
                      )}`}
                    >
                      {formatStatus(today.status)}
                    </span>
                  ) : (
                    <span className="text-sm font-medium text-gray-500">
                      Not marked
                    </span>
                  )}
                </div>
              </div>

              {/* Check In */}
              <div className="rounded-xl border bg-gray-50 p-5">
                <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
                  Check In
                </p>

                <p className="mt-3 text-lg font-semibold text-gray-800">
                  {formatTime(today?.check_in)}
                </p>
              </div>

              {/* Check Out */}
              <div className="rounded-xl border bg-gray-50 p-5">
                <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
                  Check Out
                </p>

                <p className="mt-3 text-lg font-semibold text-gray-800">
                  {formatTime(today?.check_out)}
                </p>
              </div>

            </div>

            {/* Actions */}
            <div className="mt-6 flex flex-wrap gap-3">

              {/* Check In */}
              {!today?.check_in && (
                <button
                  type="button"
                  disabled={actionLoading}
                  onClick={checkIn}
                  className="inline-flex items-center gap-2 rounded-lg bg-green-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {actionLoading ? (
                    <Loader2
                      size={17}
                      className="animate-spin"
                    />
                  ) : (
                    <LogIn size={17} />
                  )}

                  Check In
                </button>
              )}

              {/* Check Out */}
              {today?.check_in &&
                !today?.check_out && (
                  <button
                    type="button"
                    disabled={actionLoading}
                    onClick={checkOut}
                    className="inline-flex items-center gap-2 rounded-lg bg-gray-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {actionLoading ? (
                      <Loader2
                        size={17}
                        className="animate-spin"
                      />
                    ) : (
                      <LogOut size={17} />
                    )}

                    Check Out
                  </button>
                )}

              {/* Completed */}
              {today?.check_in &&
                today?.check_out && (
                  <div className="inline-flex items-center gap-2 rounded-lg bg-green-100 px-5 py-2.5 text-sm font-medium text-green-700">
                    <CheckCircle size={17} />
                    Attendance Completed
                  </div>
                )}

            </div>
          </div>
        </div>

        {/* Attendance History */}
        <div className="overflow-hidden rounded-2xl bg-white shadow-sm">

          <div className="border-b p-6">
            <div className="flex items-center gap-3">

              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100 text-gray-600">
                <CalendarDays size={20} />
              </div>

              <div>
                <h2 className="font-semibold text-gray-800">
                  Attendance History
                </h2>

                <p className="text-xs text-gray-500">
                  Your recent attendance records.
                </p>
              </div>

            </div>
          </div>

          <DataTable
            data={attendances}
            columns={columns}
            rowKey="id"

            loading={false}
            error={null}

            searchable={false}
            sortable={false}

            refreshable={true}
            onRefresh={fetchAttendance}

            emptyMessage="No attendance records found."
          />

        </div>

      </div>
    </div>
  );
};

export default Attendance;