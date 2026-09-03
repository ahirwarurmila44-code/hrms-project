import { useEffect, useState } from "react";
import {
  User,
  Mail,
  Phone,
  ArrowLeft,
  Save,
  Loader2,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import profileService from "../../services/profileService";

const ProfileEdit = () => {
  const navigate = useNavigate();

  const { user, loading } = useAuth();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [validationErrors, setValidationErrors] = useState({});

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
      });
    }
  }, [user]);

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
    setSuccess("");
    setError("");
    setValidationErrors({});

    try {
      const response = await profileService.updateProfile(
        formData
      );

      const updatedUser =
        response?.user ||
        response?.data?.user;

      if (updatedUser) {
        localStorage.setItem(
          "hrms_user",
          JSON.stringify(updatedUser)
        );
      }

      setSuccess("Profile updated successfully.");

      setTimeout(() => {
        navigate("/profile");
      }, 1000);
    } catch (err) {
      console.error(err);

      if (err.response?.status === 422) {
        setValidationErrors(
          err.response.data?.errors || {}
        );

        setError(
          err.response.data?.message ||
            "Please correct the highlighted fields."
        );
      } else {
        setError(
          err.response?.data?.message ||
            "Unable to update profile."
        );
      }
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <Loader2
          size={32}
          className="animate-spin text-gray-500"
        />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="p-6">
        <div className="rounded-xl border border-red-200 bg-red-50 p-5 text-red-600">
          User information is not available.
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="mx-auto max-w-3xl">

        <button
          type="button"
          onClick={() => navigate("/profile")}
          className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-gray-900"
        >
          <ArrowLeft size={16} />
          Back to Profile
        </button>

        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-800">
            Edit Profile
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Update your personal account information.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="overflow-hidden rounded-2xl bg-white shadow-sm"
        >
          <div className="border-b p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100 text-gray-600">
                <User size={20} />
              </div>

              <div>
                <h2 className="font-semibold text-gray-800">
                  Personal Information
                </h2>

                <p className="text-xs text-gray-500">
                  Keep your account information up to date.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-5 p-6">

            {error && (
              <div className="flex gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
                <AlertCircle
                  size={18}
                  className="shrink-0"
                />

                <span>{error}</span>
              </div>
            )}

            {success && (
              <div className="flex gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">
                <CheckCircle
                  size={18}
                  className="shrink-0"
                />

                <span>{success}</span>
              </div>
            )}

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Full Name
              </label>

              <div className="relative">
                <User
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full rounded-xl border bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-gray-900"
                  placeholder="Enter your full name"
                />
              </div>

              {validationErrors.name && (
                <p className="mt-1 text-xs text-red-600">
                  {validationErrors.name[0]}
                </p>
              )}
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Email Address
              </label>

              <div className="relative">
                <Mail
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full rounded-xl border bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-gray-900"
                  placeholder="Enter your email"
                />
              </div>

              {validationErrors.email && (
                <p className="mt-1 text-xs text-red-600">
                  {validationErrors.email[0]}
                </p>
              )}
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Phone Number
              </label>

              <div className="relative">
                <Phone
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full rounded-xl border bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-gray-900"
                  placeholder="Enter your phone number"
                />
              </div>

              {validationErrors.phone && (
                <p className="mt-1 text-xs text-red-600">
                  {validationErrors.phone[0]}
                </p>
              )}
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
              className="inline-flex items-center gap-2 rounded-lg bg-gray-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {saving ? (
                <>
                  <Loader2
                    size={16}
                    className="animate-spin"
                  />
                  Saving...
                </>
              ) : (
                <>
                  <Save size={16} />
                  Save Changes
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProfileEdit;