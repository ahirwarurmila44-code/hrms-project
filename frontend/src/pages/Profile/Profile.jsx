import {
  User,
  Mail,
  Phone,
  Shield,
  CheckCircle,
  XCircle,
  CalendarDays,
  Clock3,
  Wallet,
  Settings,
  KeyRound,
  Pencil,
  Users,
  Building2,
  FileText,
  Activity,
  Lock,
  ChevronRight,
} from "lucide-react";

import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";  

const Profile = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto mb-3 h-8 w-8 animate-spin rounded-full border-4 border-gray-200 border-t-amber-500" />

          <p className="text-sm text-gray-500">Loading profile...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="p-6">
        <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-red-600">
          User information is not available.
        </div>
      </div>
    );
  }

  const permissions = user.role?.permissions || user.permissions || [];

  const roleName = user.role?.name || user.role?.slug || "N/A";

  const initials =
    user.name
      ?.split(" ")
      .map((name) => name.charAt(0))
      .join("")
      .substring(0, 2)
      .toUpperCase() || "U";

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="mx-auto max-w-7xl">
        {/* =====================================================
            PAGE HEADER
        ===================================================== */}

        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">My Profile</h1>

            <p className="mt-1 text-sm text-gray-500">
              View and manage your account information.
            </p>
          </div>

          <div className="flex gap-3">
            <Link
              to="/settings"
              className="inline-flex items-center gap-2 rounded-lg border bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm transition hover:bg-gray-50"
            >
              <Settings size={16} />
              Settings
            </Link>

            <Link
              to="/profile/edit"
              className="inline-flex items-center gap-2 rounded-lg bg-gray-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-gray-800"
            >
              <Pencil size={16} />
              Edit Profile
            </Link>
          </div>
        </div>

        {/* =====================================================
            PROFILE HEADER CARD
        ===================================================== */}

        <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
          <div className="border-b bg-gradient-to-r from-gray-900 to-gray-800 p-6">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
              {/* Avatar */}

              <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full border-4 border-white/20 bg-amber-100 text-2xl font-bold text-amber-600">
                {initials}
              </div>

              {/* Basic information */}

              <div className="flex-1 text-white">
                <h2 className="text-2xl font-bold">{user.name || "User"}</h2>

                <p className="mt-1 text-sm text-gray-300">{user.email}</p>

                <div className="mt-3 flex flex-wrap items-center gap-2">
                  {/* Role */}

                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white">
                    {roleName}
                  </span>

                  {/* Status */}

                  {user.is_active ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-green-500/20 px-3 py-1 text-xs font-medium text-green-300">
                      <CheckCircle size={13} />
                      Active
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-full bg-red-500/20 px-3 py-1 text-xs font-medium text-red-300">
                      <XCircle size={13} />
                      Inactive
                    </span>
                  )}
                </div>
              </div>

              {/* User ID */}

              <div className="rounded-xl bg-white/10 p-4 text-sm text-white">
                <p className="text-xs text-gray-400">User ID</p>

                <p className="mt-1 font-semibold">#{user.id}</p>
              </div>
            </div>
          </div>

          {/* =====================================================
              ACCOUNT INFORMATION
          ===================================================== */}

          <div className="p-6">
            <SectionTitle
              icon={<User size={18} />}
              title="Personal Information"
              description="Basic information associated with your account."
            />

            <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              <ProfileField
                icon={<User />}
                label="Full Name"
                value={user.name}
              />

              <ProfileField
                icon={<Mail />}
                label="Email Address"
                value={user.email}
              />

              <ProfileField
                icon={<Phone />}
                label="Phone Number"
                value={user.phone}
              />

              <ProfileField icon={<Shield />} label="Role" value={roleName} />

              <ProfileField
                icon={<Activity />}
                label="Account Status"
                value={user.is_active ? "Active" : "Inactive"}
              />

              <ProfileField icon={<User />} label="User ID" value={user.id} />
            </div>
          </div>

          {/* =====================================================
              EMPLOYMENT INFORMATION
          ===================================================== */}

          <div className="border-t p-6">
            <SectionTitle
              icon={<Building2 size={18} />}
              title="Employment Information"
              description="Information related to your organization and employment."
            />

            <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              <ProfileField
                icon={<Building2 />}
                label="Department"
                value={
                  user.department?.name ||
                  user.department_name ||
                  user.department ||
                  "N/A"
                }
              />

              <ProfileField
                icon={<Users />}
                label="Manager"
                value={user.manager?.name || user.manager_name || "N/A"}
              />

              <ProfileField
                icon={<FileText />}
                label="Employee ID"
                value={
                  user.employee?.employee_code || user.employee_id || "N/A"
                }
              />

              <ProfileField
                icon={<User />}
                label="Designation"
                value={
                  user.employee?.designation?.name || user.designation || "N/A"
                }
              />

              <ProfileField
                icon={<CalendarDays />}
                label="Joining Date"
                value={
                  user.employee?.joining_date || user.joining_date || "N/A"
                }
              />

              <ProfileField
                icon={<Activity />}
                label="Employment Status"
                value={
                  user.employee?.employment_status ||
                  user.employment_status ||
                  "N/A"
                }
              />
            </div>
          </div>

          {/* =====================================================
              ROLE & PERMISSIONS
          ===================================================== */}

          <div className="border-t p-6">
            <SectionTitle
              icon={<Shield size={18} />}
              title="Role & Permissions"
              description="Access rights assigned to your account."
            />

            <div className="mt-5">
              <div className="mb-5 rounded-xl border bg-gray-50 p-4">
                <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
                  Current Role
                </p>

                <div className="mt-2 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
                    <Shield size={20} />
                  </div>

                  <div>
                    <p className="font-semibold text-gray-800">{roleName}</p>

                    <p className="text-xs text-gray-500">
                      {user.role?.slug || "N/A"}
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-gray-700">
                    Permissions
                  </h3>

                  <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600">
                    {permissions.length} permissions
                  </span>
                </div>

                {permissions.length === 0 ? (
                  <p className="rounded-lg bg-gray-50 p-4 text-sm text-gray-500">
                    No permissions assigned.
                  </p>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {permissions.map((permission, index) => {
                      const permissionName =
                        typeof permission === "string"
                          ? permission
                          : permission?.slug;

                      return (
                        <span
                          key={permission?.id || permissionName || index}
                          className="rounded-full bg-green-100 px-3 py-1.5 text-xs font-medium text-green-700"
                        >
                          {permissionName}
                        </span>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* =====================================================
              SECURITY
          ===================================================== */}

          <div className="border-t p-6">
            <SectionTitle
              icon={<Lock size={18} />}
              title="Account & Security"
              description="Manage your account security."
            />

            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <EssentialLink
                to="/profile/edit"
                icon={<Pencil />}
                title="Edit Profile"
                description="Update your personal information."
              />

              <EssentialLink
                to="/change-password"
                icon={<KeyRound />}
                title="Change Password"
                description="Update your account password."
              />

              <EssentialLink
                to="/settings"
                icon={<Settings />}
                title="Account Settings"
                description="Manage your account preferences."
              />

              <EssentialLink
                to="/activity"
                icon={<Activity />}
                title="Login Activity"
                description="Review recent account activity."
              />
            </div>
          </div>

          {/* =====================================================
              ESSENTIAL HRMS LINKS
          ===================================================== */}

          <div className="border-t p-6">
            <SectionTitle
              icon={<Activity size={18} />}
              title="Essential HRMS Links"
              description="Quick access to frequently used HRMS modules."
            />

            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <EssentialLink
                to="/attendance"
                icon={<Clock3 />}
                title="Attendance"
                description="View your attendance."
              />

              <EssentialLink
                to="/leaves"
                icon={<CalendarDays />}
                title="Leaves"
                description="Apply and track leaves."
              />

              <EssentialLink
                to="/payroll"
                icon={<Wallet />}
                title="Payroll"
                description="View salary and payroll."
              />

              <EssentialLink
                to="/employees"
                icon={<Users />}
                title="Employees"
                description="View employee directory."
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/*
|--------------------------------------------------------------------------
| Section Title
|--------------------------------------------------------------------------
*/

const SectionTitle = ({ icon, title, description }) => {
  return (
    <div className="flex items-start gap-3">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-gray-600">
        {icon}
      </div>

      <div>
        <h2 className="font-semibold text-gray-800">{title}</h2>

        <p className="mt-0.5 text-xs text-gray-500">{description}</p>
      </div>
    </div>
  );
};

/*
|--------------------------------------------------------------------------
| Profile Field
|--------------------------------------------------------------------------
*/

const ProfileField = ({ icon, label, value }) => {
  return (
    <div>
      <label className="mb-2 block text-xs font-medium uppercase tracking-wide text-gray-500">
        {label}
      </label>

      <div className="flex min-h-[52px] items-center gap-3 rounded-xl border bg-gray-50 px-4 py-3">
        {icon && <div className="text-gray-400">{icon}</div>}

        <span className="text-sm font-medium text-gray-800">
          {value || "N/A"}
        </span>
      </div>
    </div>
  );
};

/*
|--------------------------------------------------------------------------
| Essential Link
|--------------------------------------------------------------------------
*/

const EssentialLink = ({ to, icon, title, description }) => {
  return (
    <Link
      to={to}
      className="group flex items-center gap-4 rounded-xl border bg-white p-4 transition hover:border-gray-300 hover:bg-gray-50 hover:shadow-sm"
    >
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gray-100 text-gray-600 transition group-hover:bg-gray-900 group-hover:text-white">
        {icon}
      </div>

      <div className="min-w-0 flex-1">
        <h3 className="text-sm font-semibold text-gray-800">{title}</h3>

        <p className="mt-1 text-xs text-gray-500">{description}</p>
      </div>

      <ChevronRight
        size={17}
        className="shrink-0 text-gray-400 transition group-hover:translate-x-1 group-hover:text-gray-700"
      />
    </Link>
  );
};

export default Profile;
