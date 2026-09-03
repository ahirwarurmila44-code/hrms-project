import { useState } from "react";
import {
  Settings as SettingsIcon,
  Bell,
  Mail,
  Monitor,
  Save,
  ArrowLeft,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

const Settings = () => {
  const navigate = useNavigate();

  const [settings, setSettings] = useState({
    email_notifications: true,
    leave_notifications: true,
    attendance_notifications: true,
    login_notifications: true,
    compact_mode: false,
  });

  const [saved, setSaved] = useState(false);

  const handleChange = (name) => {
    setSettings((prev) => ({
      ...prev,
      [name]: !prev[name],
    }));

    setSaved(false);
  };

  const handleSave = () => {
    localStorage.setItem(
      "hrms_settings",
      JSON.stringify(settings)
    );

    setSaved(true);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="mx-auto max-w-4xl">

        <button
          type="button"
          onClick={() => navigate("/profile")}
          className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-gray-900"
        >
          <ArrowLeft size={16} />
          Back to Profile
        </button>

        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-800">
            Account Settings
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Manage your HRMS account preferences.
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl bg-white shadow-sm">

          {/* General */}

          <SettingsSection
            icon={<SettingsIcon size={18} />}
            title="General"
            description="General account preferences."
          >
            <SettingToggle
              icon={<Monitor />}
              title="Compact Mode"
              description="Use a more compact interface."
              checked={settings.compact_mode}
              onChange={() => handleChange("compact_mode")}
            />
          </SettingsSection>

          {/* Notifications */}

          <SettingsSection
            icon={<Bell size={18} />}
            title="Notifications"
            description="Choose which notifications you want to receive."
          >
            <SettingToggle
              icon={<Mail />}
              title="Email Notifications"
              description="Receive important account notifications."
              checked={settings.email_notifications}
              onChange={() =>
                handleChange("email_notifications")
              }
            />

            <SettingToggle
              icon={<Bell />}
              title="Leave Notifications"
              description="Receive leave-related notifications."
              checked={settings.leave_notifications}
              onChange={() =>
                handleChange("leave_notifications")
              }
            />

            <SettingToggle
              icon={<Bell />}
              title="Attendance Notifications"
              description="Receive attendance-related notifications."
              checked={settings.attendance_notifications}
              onChange={() =>
                handleChange("attendance_notifications")
              }
            />

            <SettingToggle
              icon={<Bell />}
              title="Login Notifications"
              description="Receive notifications about account logins."
              checked={settings.login_notifications}
              onChange={() =>
                handleChange("login_notifications")
              }
            />
          </SettingsSection>

          {/* Save */}

          <div className="flex items-center justify-end gap-4 border-t bg-gray-50 p-6">

            {saved && (
              <span className="text-sm text-green-600">
                Settings saved successfully.
              </span>
            )}

            <button
              type="button"
              onClick={handleSave}
              className="inline-flex items-center gap-2 rounded-lg bg-gray-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-gray-800"
            >
              <Save size={16} />
              Save Settings
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const SettingsSection = ({
  icon,
  title,
  description,
  children,
}) => {
  return (
    <div className="border-b p-6">
      <div className="flex items-start gap-3">

        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-100 text-gray-600">
          {icon}
        </div>

        <div>
          <h2 className="font-semibold text-gray-800">
            {title}
          </h2>

          <p className="mt-0.5 text-xs text-gray-500">
            {description}
          </p>
        </div>
      </div>

      <div className="mt-5 space-y-3">
        {children}
      </div>
    </div>
  );
};

const SettingToggle = ({
  icon,
  title,
  description,
  checked,
  onChange,
}) => {
  return (
    <button
      type="button"
      onClick={onChange}
      className="flex w-full items-center gap-4 rounded-xl border p-4 text-left transition hover:bg-gray-50"
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100 text-gray-600">
        {icon}
      </div>

      <div className="flex-1">
        <h3 className="text-sm font-semibold text-gray-800">
          {title}
        </h3>

        <p className="mt-1 text-xs text-gray-500">
          {description}
        </p>
      </div>

      <div
        className={`relative h-6 w-11 rounded-full transition ${
          checked ? "bg-gray-900" : "bg-gray-300"
        }`}
      >
        <div
          className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
            checked ? "left-6" : "left-1"
          }`}
        />
      </div>
    </button>
  );
};

export default Settings;