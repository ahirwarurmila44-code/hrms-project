import { useEffect, useState } from "react";
import { CalendarDays, ArrowLeft, Loader2 } from "lucide-react";

import { useNavigate } from "react-router-dom";
import api from "../../api/api";

const ApplyLeave = () => {
  const navigate = useNavigate();

  const [leaveTypes, setLeaveTypes] = useState([]);

  const [formData, setFormData] = useState({
    leave_type: "",
    start_date: "",
    end_date: "",
    reason: "",
  });

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    fetchLeaveTypes();
  }, []);

  const fetchLeaveTypes = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/leaves/types");

      console.log("Leave Types API Response:", response.data);

      const data = response.data;

      let types = [];

      if (Array.isArray(data)) {
        types = data;
      } else if (Array.isArray(data.leave_types)) {
        types = data.leave_types;
      } else if (Array.isArray(data.data)) {
        types = data.data;
      } else if (Array.isArray(data.data?.leave_types)) {
        types = data.data.leave_types;
      }

      console.log("Normalized Leave Types:", types);

      setLeaveTypes(types);

      if (types.length === 0) {
        setError("No active leave types found.");
      }
    } catch (err) {
      console.error("Leave Types Error:", err);

      setError(err.response?.data?.message || "Unable to load leave types.");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const submit = async (e) => {
    e.preventDefault();

    try {
      setSubmitting(true);
      setError("");
      setSuccess("");

      const response = await api.post("/leaves", formData);

      setSuccess(
        response.data?.message || "Leave request submitted successfully.",
      );

      setTimeout(() => {
        navigate("/leaves");
      }, 1000);
    } catch (err) {
      console.error(err);

      if (err.response?.data?.errors) {
        const messages = Object.values(err.response.data.errors)
          .flat()
          .join(" ");

        setError(messages);
      } else {
        setError(
          err.response?.data?.message || "Unable to submit leave request.",
        );
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <Loader2 size={32} className="animate-spin text-gray-500" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="mx-auto max-w-3xl">
        <button
          type="button"
          onClick={() => navigate("/leaves")}
          className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-gray-900"
        >
          <ArrowLeft size={16} />
          Back to Leaves
        </button>

        <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
          <div className="border-b p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100 text-gray-600">
                <CalendarDays size={20} />
              </div>

              <div>
                <h1 className="font-semibold text-gray-800">Apply for Leave</h1>

                <p className="text-xs text-gray-500">
                  Submit a new leave request.
                </p>
              </div>
            </div>
          </div>

          <form onSubmit={submit} className="space-y-6 p-6">
            {error && (
              <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
                {error}
              </div>
            )}

            {success && (
              <div className="rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">
                {success}
              </div>
            )}

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Leave Type
              </label>

              <select
                name="leave_type_id"
                value={formData.leave_type_id}
                onChange={handleChange}
                required
                className="w-full rounded-lg border px-4 py-3 text-sm outline-none focus:border-gray-900"
              >
                <option value="">Select leave type</option>

                {leaveTypes.map((type) => (
                  <option key={type.id} value={type.id}>
                    {type.name}
                    {type.is_paid ? " (Paid)" : " (Unpaid)"}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  From Date
                </label>

                <input
                  type="date"
                  name="from_date"
                  value={formData.start_date}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border px-4 py-3 text-sm outline-none focus:border-gray-900"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  To Date
                </label>

                <input
                  type="date"
                  name="to_date"
                  value={formData.end_date}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border px-4 py-3 text-sm outline-none focus:border-gray-900"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Reason
              </label>

              <textarea
                name="reason"
                value={formData.reason}
                onChange={handleChange}
                required
                rows={5}
                placeholder="Enter reason for leave..."
                className="w-full resize-none rounded-lg border px-4 py-3 text-sm outline-none focus:border-gray-900"
              />
            </div>

            <div className="flex justify-end gap-3 border-t pt-5">
              <button
                type="button"
                onClick={() => navigate("/leaves")}
                className="rounded-lg border px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 rounded-lg bg-gray-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-gray-800 disabled:opacity-50"
              >
                {submitting && <Loader2 size={16} className="animate-spin" />}
                Submit Leave
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ApplyLeave;
