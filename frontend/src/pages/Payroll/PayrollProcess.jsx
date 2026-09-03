import { useState } from "react";
import { ArrowLeft, CheckCircle, Loader2, Wallet } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../api/api";

const PayrollProcess = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleProcess = async () => {
    try {
      setProcessing(true);
      setError("");
      setSuccess("");

      await api.patch(`/admin/payroll/${id}/process`);

      setSuccess("Payroll processed successfully.");

      setTimeout(() => {
        navigate(`/payroll/${id}`);
      }, 1000);
    } catch (err) {
      console.error("Payroll process error:", err);

      setError(err.response?.data?.message || "Failed to process payroll.");
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="mx-auto max-w-2xl">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <Wallet size={26} className="text-blue-600" />

              <h1 className="text-2xl font-bold text-gray-900">
                Process Payroll
              </h1>
            </div>

            <p className="mt-1 text-sm text-gray-500">
              Process this payroll record for payment.
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 rounded-lg border bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            <ArrowLeft size={18} />
            Back
          </button>
        </div>

        {/* Card */}
        <div className="rounded-xl border bg-white p-6 shadow-sm">
          <div className="mb-6 rounded-lg bg-blue-50 p-5">
            <div className="flex items-start gap-3">
              <CheckCircle size={24} className="mt-0.5 text-blue-600" />

              <div>
                <h2 className="font-semibold text-blue-900">Process Payroll</h2>

                <p className="mt-1 text-sm leading-6 text-blue-700">
                  Processing payroll will change its status from
                  <strong> draft </strong>
                  to
                  <strong> processed</strong>.
                </p>
              </div>
            </div>
          </div>

          {/* Error */}
          {error && (
            <div className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          )}

          {/* Success */}
          {success && (
            <div className="mb-5 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
              {success}
            </div>
          )}

          {/* Payroll ID */}
          <div className="mb-6 rounded-lg border bg-gray-50 p-4">
            <p className="text-sm text-gray-500">Payroll ID</p>

            <p className="mt-1 text-lg font-semibold text-gray-900">#{id}</p>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 border-t pt-5">
            <button
              type="button"
              onClick={() => navigate(-1)}
              disabled={processing}
              className="rounded-lg border border-gray-300 bg-white px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-60"
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={handleProcess}
              disabled={processing}
              className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {processing ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <CheckCircle size={18} />
                  Process Payroll
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PayrollProcess;
