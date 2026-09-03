import { useEffect, useState } from "react";
import {
  ArrowLeft,
  CalendarDays,
  Clock,
  CheckCircle,
  XCircle,
  Loader2,
  Edit,
  X,
} from "lucide-react";

import { useNavigate, useParams } from "react-router-dom";
import api from "../../api/api";

const LeaveDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [leave, setLeave] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchLeave();
  }, [id]);

  const fetchLeave = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get(`/leaves/${id}`);

      const data = response.data?.data || response.data;

      setLeave(data);
    } catch (err) {
      console.error(err);

      setError(
        err.response?.data?.message ||
          "Unable to load leave details."
      );
    } finally {
      setLoading(false);
    }
  };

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

  const statusIcon = (status) => {
    if (status === "approved") {
      return <CheckCircle size={16} />;
    }

    if (status === "rejected") {
      return <XCircle size={16} />;
    }

    if (status === "cancelled") {
      return <X size={16} />;
    }

    return <Clock size={16} />;
  };

  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <div className="text-center">
          <Loader2
            size={32}
            className="mx-auto mb-3 animate-spin text-gray-500"
          />

          <p className="text-sm text-gray-500">
            Loading leave details...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="mx-auto max-w-4xl">
          <button
            type="button"
            onClick={() => navigate("/leaves")}
            className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-gray-900"
          >
            <ArrowLeft size={16} />
            Back to Leaves
          </button>

          <div className="rounded-xl border border-red-200 bg-red-50 p-5 text-sm text-red-600">
            {error}
          </div>
        </div>
      </div>
    );
  }

  if (!leave) {
    return null;
  }

  const leaveType =
    leave.leave_type_details?.name ||
    leave.leave_type_name ||
    leave.leave_type?.name ||
    "N/A";

  const employee = leave.employee;

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="mx-auto max-w-4xl">

        {/* Back */}
        <button
          type="button"
          onClick={() => navigate("/leaves")}
          className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-gray-900"
        >
          <ArrowLeft size={16} />
          Back to Leaves
        </button>

        {/* Header */}
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">
              Leave Details
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              View your leave application details.
            </p>
          </div>

          <div className="flex gap-3">

            {leave.status === "pending" && (
              <button
                type="button"
                onClick={() =>
                  navigate(`/leaves/${leave.id}/edit`)
                }
                className="inline-flex items-center gap-2 rounded-lg bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-800"
              >
                <Edit size={16} />
                Edit Leave
              </button>
            )}

          </div>
        </div>

        {/* Status */}
        <div className="mb-6 rounded-2xl bg-white p-6 shadow-sm">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100 text-gray-600">
                <CalendarDays size={24} />
              </div>

              <div>
                <p className="text-sm text-gray-500">
                  Leave Type
                </p>

                <h2 className="text-lg font-semibold text-gray-800">
                  {leaveType}
                </h2>
              </div>
            </div>

            <span
              className={`inline-flex w-fit items-center gap-2 rounded-full px-4 py-2 text-sm font-medium ${statusClass(
                leave.status
              )}`}
            >
              {statusIcon(leave.status)}

              <span className="capitalize">
                {leave.status}
              </span>
            </span>

          </div>
        </div>

        {/* Leave Information */}
        <div className="mb-6 rounded-2xl bg-white shadow-sm">

          <div className="border-b p-6">
            <h2 className="font-semibold text-gray-800">
              Leave Information
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              Details of your leave application.
            </p>
          </div>

          <div className="grid gap-6 p-6 sm:grid-cols-2">

            <div>
              <p className="text-xs font-medium uppercase text-gray-400">
                From Date
              </p>

              <p className="mt-1 text-sm font-semibold text-gray-800">
                {leave.start_date || "N/A"}
              </p>
            </div>

            <div>
              <p className="text-xs font-medium uppercase text-gray-400">
                To Date
              </p>

              <p className="mt-1 text-sm font-semibold text-gray-800">
                {leave.from_date || "N/A"}
              </p>
            </div>

            <div>
              <p className="text-xs font-medium uppercase text-gray-400">
                Total Days
              </p>

              <p className="mt-1 text-sm font-semibold text-gray-800">
                {leave.days ?? "N/A"}
              </p>
            </div>

            <div>
              <p className="text-xs font-medium uppercase text-gray-400">
                Leave Type
              </p>

              <p className="mt-1 text-sm font-semibold text-gray-800">
                {leaveType}
              </p>
            </div>

            <div>
              <p className="text-xs font-medium uppercase text-gray-400">
                Leave Code
              </p>

              <p className="mt-1 text-sm font-semibold text-gray-800">
                {leave.leave_type_details?.code || "N/A"}
              </p>
            </div>

            <div>
              <p className="text-xs font-medium uppercase text-gray-400">
                Paid Leave
              </p>

              <p className="mt-1 text-sm font-semibold text-gray-800">
                {leave.leave_type_details?.is_paid
                  ? "Yes"
                  : "No"}
              </p>
            </div>

          </div>
        </div>

        {/* Reason */}
        <div className="mb-6 rounded-2xl bg-white shadow-sm">

          <div className="border-b p-6">
            <h2 className="font-semibold text-gray-800">
              Reason
            </h2>
          </div>

          <div className="p-6">
            <p className="whitespace-pre-wrap text-sm leading-6 text-gray-600">
              {leave.reason || "No reason provided."}
            </p>
          </div>

        </div>

        {/* Employee */}
        {employee && (
          <div className="rounded-2xl bg-white shadow-sm">

            <div className="border-b p-6">
              <h2 className="font-semibold text-gray-800">
                Employee Information
              </h2>
            </div>

            <div className="grid gap-6 p-6 sm:grid-cols-2">

              <div>
                <p className="text-xs font-medium uppercase text-gray-400">
                  Employee
                </p>

                <p className="mt-1 text-sm font-semibold text-gray-800">
                  {employee.first_name} {employee.last_name}
                </p>
              </div>

              <div>
                <p className="text-xs font-medium uppercase text-gray-400">
                  Employee Code
                </p>

                <p className="mt-1 text-sm font-semibold text-gray-800">
                  {employee.employee_code || "N/A"}
                </p>
              </div>

              {employee.department && (
                <div>
                  <p className="text-xs font-medium uppercase text-gray-400">
                    Department
                  </p>

                  <p className="mt-1 text-sm font-semibold text-gray-800">
                    {employee.department.name}
                  </p>
                </div>
              )}

              {employee.designation && (
                <div>
                  <p className="text-xs font-medium uppercase text-gray-400">
                    Designation
                  </p>

                  <p className="mt-1 text-sm font-semibold text-gray-800">
                    {employee.designation.name}
                  </p>
                </div>
              )}

            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default LeaveDetail;
