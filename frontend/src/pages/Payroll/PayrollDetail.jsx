import { useEffect, useState } from "react";
import {
  ArrowLeft,
  CalendarDays,
  Clock3,
  Loader2,
  Wallet,
  CheckCircle,
  XCircle,
  FileText,
} from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../api/api";

const PayrollDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [payroll, setPayroll] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchPayroll();
  }, [id]);

  const fetchPayroll = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get(`/payroll/${id}`);

      const data = response.data?.data;

      setPayroll(data);
    } catch (err) {
      console.error("Payroll detail error:", err);

      setError(
        err.response?.data?.message || "Failed to load payroll details.",
      );
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "paid":
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-700">
            <CheckCircle size={15} />
            Paid
          </span>
        );

      case "processed":
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700">
            <CheckCircle size={15} />
            Processed
          </span>
        );

      case "cancelled":
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-red-100 px-3 py-1 text-sm font-medium text-red-700">
            <XCircle size={15} />
            Cancelled
          </span>
        );

      default:
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-yellow-100 px-3 py-1 text-sm font-medium text-yellow-700">
            <Clock3 size={15} />
            Draft
          </span>
        );
    }
  };

  const formatMonth = (month) => {
    if (!month) return "N/A";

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

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="flex items-center gap-2 text-gray-600">
          <Loader2 size={22} className="animate-spin" />
          Loading payroll...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="mx-auto max-w-4xl">
          <button
            onClick={() => navigate(-1)}
            className="mb-6 flex items-center gap-2 rounded-lg border bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            <ArrowLeft size={18} />
            Back
          </button>

          <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-red-700">
            {error}
          </div>
        </div>
      </div>
    );
  }

  if (!payroll) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="mx-auto max-w-4xl">
          <button
            onClick={() => navigate(-1)}
            className="mb-6 flex items-center gap-2 rounded-lg border bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            <ArrowLeft size={18} />
            Back
          </button>

          <div className="rounded-xl border bg-white p-8 text-center">
            <Wallet size={40} className="mx-auto mb-3 text-gray-400" />

            <h2 className="text-lg font-semibold text-gray-900">
              Payroll not found
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              The requested payroll record does not exist.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const employeeName =
    payroll.employee?.name ||
    [payroll.employee?.first_name, payroll.employee?.last_name]
      .filter(Boolean)
      .join(" ") ||
    "Employee";

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <Wallet size={25} className="text-blue-600" />

              <h1 className="text-2xl font-bold text-gray-900">
                Payroll Details
              </h1>
            </div>

            <p className="text-sm text-gray-500">
              {formatMonth(payroll.month)} {payroll.year}
            </p>
          </div>

          <button
            onClick={() => navigate(-1)}
            className="flex items-center justify-center gap-2 rounded-lg border bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            <ArrowLeft size={18} />
            Back
          </button>
        </div>

        {/* Payroll Summary */}
        <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-xl border bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Employee</p>

            <p className="mt-1 text-lg font-semibold text-gray-900">
              {employeeName}
            </p>

            {payroll.employee?.employee_code && (
              <p className="mt-1 text-xs text-gray-500">
                {payroll.employee.employee_code}
              </p>
            )}
          </div>

          <div className="rounded-xl border bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Payroll Period</p>

            <div className="mt-2 flex items-center gap-2 font-semibold text-gray-900">
              <CalendarDays size={18} className="text-blue-600" />
              {formatMonth(payroll.month)} {payroll.year}
            </div>
          </div>

          <div className="rounded-xl border bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Status</p>

            <div className="mt-2">{getStatusBadge(payroll.status)}</div>
          </div>
        </div>

        {/* Salary Details */}
        <div className="mb-6 rounded-xl border bg-white shadow-sm">
          <div className="border-b px-6 py-4">
            <h2 className="font-semibold text-gray-900">Salary Details</h2>
          </div>

          <div className="grid grid-cols-1 gap-4 p-6 md:grid-cols-2">
            <div className="rounded-lg bg-gray-50 p-4">
              <p className="text-sm text-gray-500">Basic Salary</p>

              <p className="mt-1 text-lg font-semibold text-gray-900">
                {formatCurrency(payroll.basic_salary)}
              </p>
            </div>

            <div className="rounded-lg bg-gray-50 p-4">
              <p className="text-sm text-gray-500">Allowances</p>

              <p className="mt-1 text-lg font-semibold text-gray-900">
                {formatCurrency(payroll.allowances)}
              </p>
            </div>

            <div className="rounded-lg bg-gray-50 p-4">
              <p className="text-sm text-gray-500">Gross Salary</p>

              <p className="mt-1 text-lg font-semibold text-blue-600">
                {formatCurrency(payroll.gross_salary)}
              </p>
            </div>

            <div className="rounded-lg bg-gray-50 p-4">
              <p className="text-sm text-gray-500">Deductions</p>

              <p className="mt-1 text-lg font-semibold text-red-600">
                {formatCurrency(payroll.deductions)}
              </p>
            </div>
          </div>

          {/* Net Salary */}
          <div className="mx-6 mb-6 rounded-xl border border-green-200 bg-green-50 p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-700">Net Salary</p>

                <p className="mt-1 text-2xl font-bold text-green-700">
                  {formatCurrency(payroll.net_salary)}
                </p>
              </div>

              <Wallet size={32} className="text-green-600" />
            </div>
          </div>
        </div>

        {/* Attendance */}
        <div className="mb-6 rounded-xl border bg-white shadow-sm">
          <div className="border-b px-6 py-4">
            <h2 className="font-semibold text-gray-900">Attendance Summary</h2>
          </div>

          <div className="grid grid-cols-1 gap-4 p-6 sm:grid-cols-3">
            <div>
              <p className="text-sm text-gray-500">Working Days</p>

              <p className="mt-1 text-xl font-semibold text-gray-900">
                {payroll.working_days ?? 0}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Present Days</p>

              <p className="mt-1 text-xl font-semibold text-gray-900">
                {payroll.present_days ?? 0}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Paid Days</p>

              <p className="mt-1 text-xl font-semibold text-gray-900">
                {payroll.paid_days ?? 0}
              </p>
            </div>
          </div>
        </div>

        {/* Payment Information */}
        <div className="mb-6 rounded-xl border bg-white shadow-sm">
          <div className="border-b px-6 py-4">
            <h2 className="font-semibold text-gray-900">Payment Information</h2>
          </div>

          <div className="grid grid-cols-1 gap-5 p-6 md:grid-cols-2">
            <div>
              <p className="text-sm text-gray-500">Payment Date</p>

              <p className="mt-1 font-medium text-gray-900">
                {payroll.payment_date || "Not paid yet"}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Payroll Status</p>

              <div className="mt-2">{getStatusBadge(payroll.status)}</div>
            </div>
          </div>
        </div>

        {/* Remarks */}
        {payroll.remarks && (
          <div className="mb-6 rounded-xl border bg-white shadow-sm">
            <div className="border-b px-6 py-4">
              <h2 className="flex items-center gap-2 font-semibold text-gray-900">
                <FileText size={18} />
                Remarks
              </h2>
            </div>

            <div className="p-6">
              <p className="whitespace-pre-wrap text-sm leading-6 text-gray-600">
                {payroll.remarks}
              </p>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="flex justify-end">
          <button
            onClick={() => navigate("/payroll")}
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
          >
            <ArrowLeft size={18} />
            Back to Payroll
          </button>
        </div>
      </div>
    </div>
  );
};

export default PayrollDetail;
