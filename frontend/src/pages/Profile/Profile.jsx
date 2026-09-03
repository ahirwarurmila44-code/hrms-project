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
  BriefcaseBusiness,
  Hash,
  CircleUserRound,
  BadgeCheck,
  Fingerprint,
  ArrowUpRight,
  UserCheck,
  CalendarCheck,
  ShieldCheck,
} from "lucide-react";

import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const Profile = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return <ProfileSkeleton />;
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-slate-50 p-6">
        <div className="mx-auto max-w-7xl">
          <div className="flex min-h-[400px] items-center justify-center">
            <div className="w-full max-w-md rounded-2xl border border-red-100 bg-white p-8 text-center shadow-sm">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-red-500">
                <User size={25} />
              </div>

              <h2 className="mt-4 text-lg font-semibold text-slate-800">
                Profile unavailable
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                User information could not be loaded. Please try again.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const permissions = Array.isArray(user.role?.permissions)
    ? user.role.permissions
    : Array.isArray(user.permissions)
      ? user.permissions
      : [];

  const roleName =
    user.role?.name || user.role?.slug || user.role_name || "N/A";

  const roleSlug = user.role?.slug || user.role?.code || "N/A";

  const departmentName =
    user.employee?.department?.name ||
    user.department?.name ||
    user.department_name ||
    (typeof user.department === "string" ? user.department : null) ||
    "N/A";

  const designationName =
    user.employee?.designation?.name ||
    user.designation?.name ||
    user.designation_name ||
    (typeof user.designation === "string" ? user.designation : null) ||
    "N/A";

  const managerName =
    user.employee?.manager?.name ||
    user.manager?.name ||
    user.manager_name ||
    "N/A";

  const employeeCode =
    user.employee?.employee_code ||
    user.employee_code ||
    user.employee_id ||
    "N/A";

  const joiningDate = user.employee?.joining_date || user.joining_date || null;

  const employmentStatus =
    user.employee?.status ||
    user.employee?.employment_status ||
    user.employment_status ||
    "N/A";

  const initials = getInitials(user.name);

  const formattedJoiningDate = formatDate(joiningDate);

  return (
    <div className="min-h-screen bg-slate-50">
      <main className="p-4 sm:p-6 lg:p-8">
        <div className="mx-auto max-w-7xl">
          {/* =====================================================
              PAGE HEADER
          ===================================================== */}

          <div className="mb-7 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="mb-2 flex items-center gap-2 text-xs font-medium text-slate-400">
                <span>Account</span>
                <ChevronRight size={13} />
                <span className="text-slate-600">My Profile</span>
              </div>

              <h5 className="text-2xl font-bold tracking-tight text-amber-400 sm:text-4xl">
                My Profile
              </h5>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                to="/settings"
                className="inline-flex h-11 items-center gap-2 rounded-xl border border-amber-400 bg-white px-4 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-slate-300 hover:bg-slate-50"
              >
                <Settings size={17} />
                Settings
              </Link>

              <Link
                to="/profile/edit"
                className="inline-flex h-11 items-center gap-2 rounded-xl bg-amber-400 px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800"
              >
                <Pencil size={17} />
                Edit Profile
              </Link>
            </div>
          </div>

          {/* =====================================================
              PROFILE HERO
          ===================================================== */}

          <section className="relative mb-6 overflow-hidden rounded-3xl bg-amber-90 shadow-xl">
            {/* Decorative background */}

            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full bg-amber-400/10 blur-3xl" />
              <div className="absolute -bottom-40 left-1/3 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl" />
            </div>

            <div className="relative p-6 sm:p-8 lg:p-10">
              <div className="flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
                {/* User identity */}

                <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                  {/* Avatar */}

                  <div className="relative shrink-0">
                    <div className="flex h-24 w-24 items-center justify-center rounded-3xl border-4 border-white/10 bg-gradient-to-br from-amber-100 to-amber-50 font-semibold text-amber-600 shadow-lg sm:h-28 sm:w-28 sm:text-4xl">
                      {user.name || "User"}
                    </div>

                    <div
                      className={`absolute bottom-1 right-1 flex h-7 w-7 items-center justify-center rounded-full border-4 border-slate-400 ${
                        user.is_active ? "bg-emerald-500" : "bg-red-500"
                      }`}
                    >
                      {user.is_active ? (
                        <CheckCircle size={13} className="text-white" />
                      ) : (
                        <XCircle size={13} className="text-white" />
                      )}
                    </div>
                  </div>

                  {/* Identity */}

                  <div>
                    {/* <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-2xl font-bold text-black sm:text-3xl">
                        {user.name || "User"}
                      </h2>

                      <BadgeCheck size={21} className="text-amber-400" />
                    </div> */}

                    <div className="mt-2 flex items-center gap-2 text-sm text-slate-500">
                      <Mail size={15} />
                      <span>{user.email || "N/A"}</span>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-black ring-2 ring-black/10">
                        <Shield size={13} />
                        {roleName}
                      </span>

                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${
                          user.is_active
                            ? "bg-emerald-500/15 text-emerald-500 ring-1 ring-emerald-400/20"
                            : "bg-red-500/15 text-red-400 ring-1 ring-red-400/20"
                        }`}
                      >
                        {user.is_active ? (
                          <CheckCircle size={13} />
                        ) : (
                          <XCircle size={13} />
                        )}

                        {user.is_active ? "Active" : "Inactive"}
                      </span>

                      {employeeCode !== "N/A" && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-black/10 px-3 py-1.5 text-xs font-semibold text-slate-600 ring-1 ring-black/10">
                          <Hash size={13} />
                          {employeeCode}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* User ID */}

                <div className="w-full rounded-2xl border border-black/10 bg-black/5 p-5 sm:w-auto sm:min-w-[190px]">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-black/10 text-black-300">
                      <Fingerprint size={21} />
                    </div>

                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-slate-600">
                        User ID
                      </p>

                      <p className="mt-1 text-lg font-bold text-amber-400">
                        #{user.id}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Hero bottom stats */}

            <div className="relative grid border-t border-black/10 sm:grid-cols-3">
              <HeroStat
                icon={<Building2 size={17} />}
                label="Department"
                value={departmentName}
              />

              <HeroStat
                icon={<BriefcaseBusiness size={17} />}
                label="Designation"
                value={designationName}
              />

              <HeroStat
                icon={<CalendarDays size={17} />}
                label="Joined"
                value={formattedJoiningDate}
                last
              />
            </div>
          </section>

          {/* =====================================================
              QUICK SUMMARY
          ===================================================== */}

          <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <SummaryCard
              icon={<ShieldCheck />}
              label="Account Role"
              value={roleName}
              description={roleSlug}
            />

            <SummaryCard
              icon={<KeyRound />}
              label="Permissions"
              value={permissions.length}
              description="Access permissions"
            />

            <SummaryCard
              icon={<UserCheck />}
              label="Account Status"
              value={user.is_active ? "Active" : "Inactive"}
              description="Current account state"
              positive={user.is_active}
            />

            <SummaryCard
              icon={<CalendarCheck />}
              label="Employment"
              value={employmentStatus}
              description={
                joiningDate
                  ? `Since ${formattedJoiningDate}`
                  : "Employment status"
              }
            />
          </div>

          {/* =====================================================
              MAIN CONTENT
          ===================================================== */}

          <div className="grid gap-6 xl:grid-cols-3">
            {/* ===================================================
                LEFT / MAIN COLUMN
            =================================================== */}

            <div className="space-y-6 xl:col-span-2">
              {/* PERSONAL INFORMATION */}

              <ProfileSection
                icon={<User size={18} />}
                title="Personal Information"
                description="Basic information associated with your account."
                action={
                  <Link
                    to="/profile/edit"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 transition hover:text-slate-900"
                  >
                    Edit
                    <ArrowUpRight size={14} />
                  </Link>
                }
              >
                <div className="grid gap-4 sm:grid-cols-2">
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

                  <ProfileField
                    icon={<Shield />}
                    label="Role"
                    value={roleName}
                  />

                  <ProfileField
                    icon={<Activity />}
                    label="Account Status"
                    value={user.is_active ? "Active" : "Inactive"}
                    status={user.is_active}
                  />

                  <ProfileField
                    icon={<Fingerprint />}
                    label="User ID"
                    value={`#${user.id}`}
                  />
                </div>
              </ProfileSection>

              {/* EMPLOYMENT INFORMATION */}

              <ProfileSection
                icon={<Building2 size={18} />}
                title="Employment Information"
                description="Organization and employment details."
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <ProfileField
                    icon={<Building2 />}
                    label="Department"
                    value={departmentName}
                  />

                  <ProfileField
                    icon={<BriefcaseBusiness />}
                    label="Designation"
                    value={designationName}
                  />

                  <ProfileField
                    icon={<Users />}
                    label="Manager"
                    value={managerName}
                  />

                  <ProfileField
                    icon={<Hash />}
                    label="Employee ID"
                    value={employeeCode}
                  />

                  <ProfileField
                    icon={<CalendarDays />}
                    label="Joining Date"
                    value={formattedJoiningDate}
                  />

                  <ProfileField
                    icon={<Activity />}
                    label="Employment Status"
                    value={employmentStatus}
                  />
                </div>
              </ProfileSection>

              {/* ROLE & PERMISSIONS */}

              <ProfileSection
                icon={<Shield size={18} />}
                title="Role & Permissions"
                description="Access rights currently assigned to your account."
              >
                {/* Current role */}

                <div className="mb-5 rounded-2xl border border-slate-200 bg-slate-50 p-5">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-900 text-white shadow-sm">
                        <Shield size={21} />
                      </div>

                      <div>
                        <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                          Current Role
                        </p>

                        <h3 className="mt-1 font-semibold text-slate-800">
                          {roleName}
                        </h3>

                        <p className="mt-0.5 text-xs text-slate-500">
                          {roleSlug}
                        </p>
                      </div>
                    </div>

                    <div className="inline-flex w-fit items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-100">
                      <CheckCircle size={13} />
                      Assigned
                    </div>
                  </div>
                </div>

                {/* Permission heading */}

                <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="text-sm font-semibold text-slate-800">
                      Permissions
                    </h3>

                    <p className="mt-1 text-xs text-slate-500">
                      Access available through your current role.
                    </p>
                  </div>

                  <span className="w-fit rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                    {permissions.length}{" "}
                    {permissions.length === 1 ? "permission" : "permissions"}
                  </span>
                </div>

                {permissions.length === 0 ? (
                  <EmptyState
                    icon={<Lock size={20} />}
                    title="No permissions assigned"
                    description="Your account currently has no explicit permissions."
                  />
                ) : (
                  <div className="grid gap-3 sm:grid-cols-2">
                    {permissions.map((permission, index) => (
                      <PermissionItem
                        key={
                          permission?.id ||
                          permission?.slug ||
                          permission ||
                          index
                        }
                        permission={permission}
                      />
                    ))}
                  </div>
                )}
              </ProfileSection>
            </div>

            {/* ===================================================
                RIGHT COLUMN
            =================================================== */}

            <div className="space-y-6">
              {/* SECURITY */}

              <ProfileSection
                icon={<Lock size={18} />}
                title="Account & Security"
                description="Manage your account security."
              >
                <div className="space-y-3">
                  <SecurityLink
                    to="/profile/edit"
                    icon={<Pencil />}
                    title="Edit Profile"
                    description="Update personal information."
                  />

                  <SecurityLink
                    to="/change-password"
                    icon={<KeyRound />}
                    title="Change Password"
                    description="Update your account password."
                  />

                  <SecurityLink
                    to="/settings"
                    icon={<Settings />}
                    title="Account Settings"
                    description="Manage account preferences."
                  />

                  <SecurityLink
                    to="/activity"
                    icon={<Activity />}
                    title="Login Activity"
                    description="Review recent account activity."
                  />
                </div>
              </ProfileSection>

              {/* ACCOUNT STATUS */}

              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="border-b border-slate-100 p-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                      <Activity size={18} />
                    </div>

                    <div>
                      <h2 className="font-semibold text-slate-800">
                        Account Status
                      </h2>

                      <p className="mt-0.5 text-xs text-slate-500">
                        Current account health
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-5">
                  <div
                    className={`rounded-2xl p-4 ${
                      user.is_active ? "bg-emerald-50" : "bg-red-50"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-full ${
                          user.is_active
                            ? "bg-emerald-100 text-emerald-600"
                            : "bg-red-100 text-red-600"
                        }`}
                      >
                        {user.is_active ? (
                          <CheckCircle size={21} />
                        ) : (
                          <XCircle size={21} />
                        )}
                      </div>

                      <div>
                        <p
                          className={`font-semibold ${
                            user.is_active ? "text-emerald-800" : "text-red-800"
                          }`}
                        >
                          {user.is_active
                            ? "Account is active"
                            : "Account is inactive"}
                        </p>

                        <p
                          className={`mt-1 text-xs ${
                            user.is_active ? "text-emerald-600" : "text-red-600"
                          }`}
                        >
                          {user.is_active
                            ? "You have access to the HRMS system."
                            : "Please contact an administrator."}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* HRMS LINKS */}

              <ProfileSection
                icon={<Activity size={18} />}
                title="HRMS Modules"
                description="Quick access to frequently used modules."
              >
                <div className="space-y-3">
                  <ModuleLink
                    to="/attendance"
                    icon={<Clock3 />}
                    title="Attendance"
                    description="View your attendance"
                  />

                  <ModuleLink
                    to="/leaves"
                    icon={<CalendarDays />}
                    title="Leaves"
                    description="Apply and track leaves"
                  />

                  <ModuleLink
                    to="/payroll"
                    icon={<Wallet />}
                    title="Payroll"
                    description="View salary and payroll"
                  />

                  <ModuleLink
                    to="/employees"
                    icon={<Users />}
                    title="Employees"
                    description="Employee directory"
                  />
                </div>
              </ProfileSection>
            </div>
          </div>

          {/* =====================================================
              FOOTER INFORMATION
          ===================================================== */}

          <div className="mt-6 flex flex-col gap-2 rounded-2xl border border-slate-200 bg-white px-5 py-4 text-xs text-slate-400 shadow-sm sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2">
              <CircleUserRound size={14} />
              <span>HRMS Account Profile</span>
            </div>

            <span>User ID #{user.id}</span>
          </div>
        </div>
      </main>
    </div>
  );
};

/* ================================================================
   HERO STAT
================================================================ */

const HeroStat = ({ icon, label, value, last = false }) => {
  return (
    <div
      className={`p-4 sm:p-5 ${
        !last ? "border-b border-white/10 sm:border-b-0 sm:border-r" : ""
      }`}
    >
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-slate-300">
          {icon}
        </div>

        <div className="min-w-0">
          <p className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
            {label}
          </p>

          <p className="mt-0.5 truncate text-sm font-semibold text-slate-200">
            {value || "N/A"}
          </p>
        </div>
      </div>
    </div>
  );
};

/* ================================================================
   SUMMARY CARD
================================================================ */

const SummaryCard = ({ icon, label, value, description, positive }) => {
  return (
    <div className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start justify-between gap-4">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-slate-600 transition group-hover:bg-slate-900 group-hover:text-white">
          {icon}
        </div>

        {positive !== undefined && (
          <span
            className={`h-2.5 w-2.5 rounded-full ${
              positive ? "bg-emerald-500" : "bg-red-500"
            }`}
          />
        )}
      </div>

      <p className="mt-4 text-xs font-medium uppercase tracking-wider text-slate-400">
        {label}
      </p>

      <p className="mt-1 truncate text-xl font-bold text-slate-800">
        {value || "N/A"}
      </p>

      <p className="mt-1 truncate text-xs text-slate-500">{description}</p>
    </div>
  );
};

/* ================================================================
   PROFILE SECTION
================================================================ */

const ProfileSection = ({ icon, title, description, action, children }) => {
  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex flex-col gap-3 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
            {icon}
          </div>

          <div>
            <h2 className="font-semibold text-slate-800">{title}</h2>

            <p className="mt-1 text-xs leading-5 text-slate-500">
              {description}
            </p>
          </div>
        </div>

        {action}
      </div>

      <div className="p-5 sm:p-6">{children}</div>
    </section>
  );
};

/* ================================================================
   PROFILE FIELD
================================================================ */

const ProfileField = ({ icon, label, value, status }) => {
  return (
    <div className="group">
      <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
        {label}
      </p>

      <div className="flex min-h-[58px] items-center gap-3 rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 transition group-hover:border-slate-300 group-hover:bg-white">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-slate-400 shadow-sm">
          {icon}
        </div>

        <div className="min-w-0 flex-1">
          {status !== undefined ? (
            <div className="flex items-center gap-2">
              <span
                className={`h-2 w-2 rounded-full ${
                  status ? "bg-emerald-500" : "bg-red-500"
                }`}
              />

              <span className="truncate text-sm font-semibold text-slate-800">
                {value || "N/A"}
              </span>
            </div>
          ) : (
            <span className="block truncate text-sm font-semibold text-slate-800">
              {value || "N/A"}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

/* ================================================================
   PERMISSION ITEM
================================================================ */

const PermissionItem = ({ permission }) => {
  const name =
    typeof permission === "string"
      ? permission
      : permission?.name || permission?.slug || "Permission";

  const slug =
    typeof permission === "string" ? permission : permission?.slug || "";

  return (
    <div className="group flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 transition hover:border-slate-300 hover:bg-slate-50">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
        <CheckCircle size={17} />
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-slate-700">{name}</p>

        {slug && slug !== name && (
          <p className="mt-0.5 truncate text-[11px] text-slate-400">{slug}</p>
        )}
      </div>
    </div>
  );
};

/* ================================================================
   SECURITY LINK
================================================================ */

const SecurityLink = ({ to, icon, title, description }) => {
  return (
    <Link
      to={to}
      className="group flex items-center gap-3 rounded-xl border border-slate-200 p-3 transition hover:border-slate-300 hover:bg-slate-50"
    >
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600 transition group-hover:bg-slate-900 group-hover:text-white">
        {icon}
      </div>

      <div className="min-w-0 flex-1">
        <h3 className="text-sm font-semibold text-slate-700">{title}</h3>

        <p className="mt-0.5 truncate text-xs text-slate-400">{description}</p>
      </div>

      <ChevronRight
        size={17}
        className="shrink-0 text-slate-300 transition group-hover:translate-x-1 group-hover:text-slate-600"
      />
    </Link>
  );
};

/* ================================================================
   MODULE LINK
================================================================ */

const ModuleLink = ({ to, icon, title, description }) => {
  return (
    <Link
      to={to}
      className="group flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 transition hover:border-slate-300 hover:bg-slate-50"
    >
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600 transition group-hover:bg-amber-100 group-hover:text-amber-600">
        {icon}
      </div>

      <div className="min-w-0 flex-1">
        <h3 className="text-sm font-semibold text-slate-700">{title}</h3>

        <p className="mt-0.5 text-xs text-slate-400">{description}</p>
      </div>

      <ArrowUpRight
        size={16}
        className="shrink-0 text-slate-300 transition group-hover:text-slate-600"
      />
    </Link>
  );
};

/* ================================================================
   EMPTY STATE
================================================================ */

const EmptyState = ({ icon, title, description }) => {
  return (
    <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50 p-8 text-center">
      <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-white text-slate-400 shadow-sm">
        {icon}
      </div>

      <h3 className="mt-3 text-sm font-semibold text-slate-700">{title}</h3>

      <p className="mx-auto mt-1 max-w-sm text-xs leading-5 text-slate-400">
        {description}
      </p>
    </div>
  );
};

/* ================================================================
   LOADING SKELETON
================================================================ */

const ProfileSkeleton = () => {
  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl animate-pulse">
        <div className="mb-7">
          <div className="h-4 w-28 rounded bg-slate-200" />
          <div className="mt-3 h-9 w-56 rounded bg-slate-200" />
          <div className="mt-3 h-4 w-96 max-w-full rounded bg-slate-200" />
        </div>

        <div className="overflow-hidden rounded-3xl bg-slate-800">
          <div className="p-8">
            <div className="flex items-center gap-5">
              <div className="h-28 w-28 rounded-3xl bg-slate-700" />

              <div>
                <div className="h-7 w-56 rounded bg-slate-700" />
                <div className="mt-3 h-4 w-48 rounded bg-slate-700" />
                <div className="mt-4 h-7 w-36 rounded-full bg-slate-700" />
              </div>
            </div>
          </div>

          <div className="h-20 border-t border-slate-700" />
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((item) => (
            <div key={item} className="h-36 rounded-2xl bg-white" />
          ))}
        </div>

        <div className="mt-6 grid gap-6 xl:grid-cols-3">
          <div className="space-y-6 xl:col-span-2">
            <div className="h-80 rounded-2xl bg-white" />
            <div className="h-80 rounded-2xl bg-white" />
          </div>

          <div className="space-y-6">
            <div className="h-80 rounded-2xl bg-white" />
            <div className="h-60 rounded-2xl bg-white" />
          </div>
        </div>
      </div>
    </div>
  );
};

/* ================================================================
   HELPERS
================================================================ */

const getInitials = (name) => {
  if (!name) {
    return "U";
  }

  return name
    .trim()
    .split(/\s+/)
    .map((part) => part.charAt(0))
    .join("")
    .substring(0, 2)
    .toUpperCase();
};

const formatDate = (date) => {
  if (!date) {
    return "N/A";
  }

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) {
    return date;
  }

  return parsed.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

export default Profile;
