import { useState } from "react";

import {
  Lock,
  KeyRound,
  ArrowLeft,
  Save,
  Loader2,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import profileService from "../../services/profileService";

const ChangePassword = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    current_password: "",
    password: "",
    password_confirmation: "",
  });

  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [validationErrors, setValidationErrors] = useState({});

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setValidationErrors((previous) => ({
      ...previous,
      [name]: undefined,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setSaving(true);
    setError("");
    setSuccess("");
    setValidationErrors({});

    try {
      const response = await profileService.changePassword(formData);

      setSuccess(
        response?.message ||
          response?.data?.message ||
          "Password changed successfully.",
      );

      setFormData({
        current_password: "",
        password: "",
        password_confirmation: "",
      });

      /*
      |--------------------------------------------------------------------------
      | Password change invalidates Sanctum tokens.
      |--------------------------------------------------------------------------
      */

      localStorage.removeItem("hrms_token");
      localStorage.removeItem("hrms_user");

      setTimeout(() => {
        navigate("/login");
      }, 1500);
    } catch (err) {
      console.error(err);

      if (err.response?.status === 422) {
        setValidationErrors(err.response.data?.errors || {});

        setError(
          err.response.data?.message ||
            "Please correct the highlighted fields.",
        );
      } else {
        setError(err.response?.data?.message || "Unable to change password.");
      }
    } finally {
      setSaving(false);
    }
  };

  const fieldError = (field) => {
    return validationErrors[field]?.[0];
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="mx-auto max-w-2xl">
        <button
          type="button"
          onClick={() => navigate("/profile")}
          className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-gray-900"
        >
          <ArrowLeft size={16} />
          Back to Profile
        </button>

        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Change Password</h1>

          <p className="mt-1 text-sm text-gray-500">
            Update your account password securely.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="overflow-hidden rounded-2xl bg-white shadow-sm"
        >
          <div className="border-b p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100 text-gray-600">
                <Lock size={20} />
              </div>

              <div>
                <h2 className="font-semibold text-gray-800">
                  Password Security
                </h2>

                <p className="text-xs text-gray-500">
                  Choose a strong password that you don't reuse elsewhere.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-5 p-6">
            {error && (
              <div className="flex gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
                <AlertCircle size={18} />
                <span>{error}</span>
              </div>
            )}

            {success && (
              <div className="flex gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">
                <CheckCircle size={18} />
                <span>{success}</span>
              </div>
            )}

            <PasswordField
              name="current_password"
              label="Current Password"
              value={formData.current_password}
              onChange={handleChange}
              error={fieldError("current_password")}
            />

            <PasswordField
              name="password"
              label="New Password"
              value={formData.password}
              onChange={handleChange}
              error={fieldError("password")}
            />

            <PasswordField
              name="password_confirmation"
              label="Confirm New Password"
              value={formData.password_confirmation}
              onChange={handleChange}
              error={fieldError("password_confirmation")}
            />

            <div className="rounded-xl border bg-gray-50 p-4">
              <p className="text-xs font-semibold text-gray-700">
                Password requirements
              </p>

              <ul className="mt-2 space-y-1 text-xs text-gray-500">
                <li>• At least 8 characters</li>
                <li>• Use a combination of letters and numbers</li>
                <li>• Avoid using easily guessed information</li>
              </ul>
            </div>
          </div>

          <div className="flex justify-end gap-3 border-t bg-gray-50 p-6">
            <button
              type="button"
              onClick={() => navigate("/profile")}
              className="rounded-lg border bg-white px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-100"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-lg bg-gray-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-gray-800 disabled:opacity-60"
            >
              {saving ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Updating...
                </>
              ) : (
                <>
                  <KeyRound size={16} />
                  Change Password
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const PasswordField = ({ name, label, value, onChange, error }) => {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-gray-700">
        {label}
      </label>

      <div className="relative">
        <KeyRound
          size={18}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
        />

        <input
          type="password"
          name={name}
          value={value}
          onChange={onChange}
          className="w-full rounded-xl border bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-gray-900"
          placeholder={`Enter ${label.toLowerCase()}`}
        />
      </div>

      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
};

export default ChangePassword;
