import { useEffect, useState } from "react";
import {
  Activity,
  Monitor,
  Smartphone,
  Globe,
  Clock,
  ArrowLeft,
  Loader2,
  CheckCircle,
  LogIn,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import api from "../../api/api";

const LoginActivity = () => {
  const navigate = useNavigate();

  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchActivities();
  }, []);

  const fetchActivities = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/auth/activity");

      setActivities(
        response.data?.activities ||
          response.data?.data ||
          []
      );
    } catch (err) {
      console.error("Login activity error:", err);

      setError(
        err.response?.data?.message ||
          "Unable to load login activity."
      );
    } finally {
      setLoading(false);
    }
  };

  /*
  |--------------------------------------------------------------------------
  | Device Icon
  |--------------------------------------------------------------------------
  */

  const getDeviceIcon = (device) => {
    const value = device?.toLowerCase() || "";

    if (
      value.includes("mobile") ||
      value.includes("android") ||
      value.includes("iphone") ||
      value.includes("ipad")
    ) {
      return <Smartphone size={20} />;
    }

    return <Monitor size={20} />;
  };

  /*
  |--------------------------------------------------------------------------
  | Format Date
  |--------------------------------------------------------------------------
  */

  const formatDate = (date) => {
    if (!date) {
      return "N/A";
    }

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return date;
    }

    return parsedDate.toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  /*
  |--------------------------------------------------------------------------
  | Action Label
  |--------------------------------------------------------------------------
  */

  const getActionLabel = (action) => {
    if (!action) {
      return "Login";
    }

    return action
      .replaceAll("_", " ")
      .replace(/\b\w/g, (char) => char.toUpperCase());
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="mx-auto max-w-5xl">

        {/* =====================================================
            BACK BUTTON
        ===================================================== */}

        <button
          type="button"
          onClick={() => navigate("/profile")}
          className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-gray-600 transition hover:text-gray-900"
        >
          <ArrowLeft size={16} />
          Back to Profile
        </button>

        {/* =====================================================
            PAGE HEADER
        ===================================================== */}

        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-800">
            Login Activity
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Review recent login activity for your account.
          </p>
        </div>

        {/* =====================================================
            MAIN CARD
        ===================================================== */}

        <div className="overflow-hidden rounded-2xl bg-white shadow-sm">

          {/* =====================================================
              CARD HEADER
          ===================================================== */}

          <div className="border-b p-6">
            <div className="flex items-center gap-3">

              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100 text-gray-600">
                <Activity size={20} />
              </div>

              <div>
                <h2 className="font-semibold text-gray-800">
                  Recent Activity
                </h2>

                <p className="text-xs text-gray-500">
                  Recent authentication events.
                </p>
              </div>

            </div>
          </div>

          {/* =====================================================
              LOADING
          ===================================================== */}

          {loading && (
            <div className="flex min-h-[300px] items-center justify-center">
              <div className="text-center">

                <Loader2
                  size={32}
                  className="mx-auto animate-spin text-gray-500"
                />

                <p className="mt-3 text-sm text-gray-500">
                  Loading login activity...
                </p>

              </div>
            </div>
          )}

          {/* =====================================================
              ERROR
          ===================================================== */}

          {!loading && error && (
            <div className="p-6">

              <div className="rounded-xl border border-red-200 bg-red-50 p-5">

                <div className="flex items-start gap-3">

                  <Activity
                    size={20}
                    className="mt-0.5 shrink-0 text-red-500"
                  />

                  <div>
                    <p className="text-sm font-semibold text-red-700">
                      Unable to load login activity
                    </p>

                    <p className="mt-1 text-sm text-red-600">
                      {error}
                    </p>
                  </div>

                </div>

                <button
                  type="button"
                  onClick={fetchActivities}
                  className="mt-4 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-700"
                >
                  Try Again
                </button>

              </div>
            </div>
          )}

          {/* =====================================================
              EMPTY STATE
          ===================================================== */}

          {!loading &&
            !error &&
            activities.length === 0 && (
              <div className="p-10 text-center">

                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gray-100 text-gray-400">
                  <Activity size={28} />
                </div>

                <p className="mt-4 text-sm font-semibold text-gray-600">
                  No login activity found.
                </p>

                <p className="mt-1 text-xs text-gray-400">
                  Recent login activity will appear here.
                </p>

              </div>
            )}

          {/* =====================================================
              ACTIVITY LIST
          ===================================================== */}

          {!loading &&
            !error &&
            activities.length > 0 && (
              <div className="divide-y">

                {activities.map((activity, index) => (
                  <div
                    key={activity.id || index}
                    className="p-5 transition hover:bg-gray-50"
                  >

                    <div className="flex items-start gap-4">

                      {/* Device Icon */}

                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gray-100 text-gray-600">
                        {getDeviceIcon(activity.device)}
                      </div>

                      {/* Activity Content */}

                      <div className="min-w-0 flex-1">

                        {/* Action */}

                        <div className="flex flex-wrap items-center gap-2">

                          <h3 className="inline-flex items-center gap-2 text-sm font-semibold text-gray-800">
                            <LogIn size={15} />
                            {getActionLabel(
                              activity.action ||
                                activity.event ||
                                "login"
                            )}
                          </h3>

                          <span className="inline-flex items-center gap-1 rounded-full bg-green-100 px-2.5 py-1 text-xs font-medium text-green-700">
                            <CheckCircle size={12} />
                            Successful
                          </span>

                        </div>

                        {/* Activity Information */}

                        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">

                          {/* IP Address */}

                          <ActivityInfo
                            icon={<Globe size={14} />}
                            label="IP Address"
                            value={
                              activity.ip_address || "N/A"
                            }
                          />

                          {/* Device */}

                          <ActivityInfo
                            icon={getDeviceIcon(
                              activity.device
                            )}
                            label="Device"
                            value={
                              activity.device || "N/A"
                            }
                          />

                          {/* Browser */}

                          <ActivityInfo
                            icon={<Monitor size={14} />}
                            label="Browser"
                            value={
                              activity.browser || "N/A"
                            }
                          />

                          {/* Platform */}

                          <ActivityInfo
                            icon={<Monitor size={14} />}
                            label="Platform"
                            value={
                              activity.platform || "N/A"
                            }
                          />

                        </div>

                        {/* Login Time */}

                        <div className="mt-4 flex items-center gap-2 text-xs text-gray-500">

                          <Clock size={14} />

                          <span>
                            {formatDate(
                              activity.created_at
                            )}
                          </span>

                        </div>

                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

        </div>
      </div>
    </div>
  );
};

/*
|--------------------------------------------------------------------------
| Activity Information
|--------------------------------------------------------------------------
*/

const ActivityInfo = ({
  icon,
  label,
  value,
}) => {
  return (
    <div className="rounded-lg border bg-gray-50 px-3 py-2.5">

      <div className="flex items-center gap-1.5 text-xs text-gray-400">
        {icon}

        <span>
          {label}
        </span>
      </div>

      <p className="mt-1 truncate text-sm font-medium text-gray-700">
        {value}
      </p>

    </div>
  );
};

export default LoginActivity;
