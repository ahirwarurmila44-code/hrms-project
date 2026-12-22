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
  Activity,
  Lock,
  ChevronRight,
  BriefcaseBusiness,
  Hash,
  CircleUserRound,
  Fingerprint,
  ArrowUpRight,
  UserCheck,
  CalendarCheck,
  ShieldCheck,
} from "lucide-react";

import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import Topbar from "../../components/Layout/Topbar";

/* =========================================================
   HELPERS
========================================================= */

const getInitials = (name = "") => {
  const parts = name.trim().split(/\s+/).filter(Boolean);

  if (!parts.length) return "U";

  return parts
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join("")
    .toUpperCase();
};

const formatDate = (date) => {
  if (!date) return "N/A";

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

const formatStatus = (status) => {
  if (!status) return "N/A";

  return String(status)
    .replace(/[_-]/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
};

/* =========================================================
   MAIN COMPONENT
========================================================= */

const Profile = () => {
  const { user, loading } = useAuth();

  /* -------------------------------------------------------
     LOADING
  ------------------------------------------------------- */

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Topbar />
        <ProfileSkeleton />
      </div>
    );
  }

  /* -------------------------------------------------------
     USER NOT AVAILABLE
  ------------------------------------------------------- */

  if (!user) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Topbar />

        <main className="mx-auto flex min-h-[calc(100vh-64px)] w-full max-w-[1600px] items-center justify-center px-4 py-10 sm:px-6 lg:px-8">
          <div className="w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-500">
              <XCircle size={30} />
            </div>

            <h2 className="mt-5 text-xl font-bold text-slate-900">
              Profile unavailable
            </h2>
            <Link
              to="/dashboard"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              Back to Dashboard
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </main>
      </div>
    );
  }

  /* =======================================================
     NORMALIZE USER DATA
  ======================================================= */

  const permissions = Array.isArray(user.role?.permissions)
    ? user.role.permissions
    : Array.isArray(user.permissions)
      ? user.permissions
      : [];

  const roleName =
    user.role?.name ||
    user.role?.slug ||
    user.role_name ||
    "N/A";

  const roleSlug =
    user.role?.slug ||
    user.role?.code ||
    "N/A";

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

  const joiningDate =
    user.employee?.joining_date ||
    user.joining_date ||
    null;

  const employmentStatus =
    user.employee?.status ||
    user.employee?.employment_status ||
    user.employment_status ||
    "N/A";

  const accountStatus =
    user.is_active === false ||
    user.status === "inactive" ||
    user.status === 0
      ? "Inactive"
      : "Active";

  const emailVerified = Boolean(
    user.email_verified_at ||
      user.email_verified ||
      user.emailVerified
  );

  /* =======================================================
     UI
  ======================================================= */

  return (
    <div className="min-h-screen bg-slate-50">
      <Topbar />
      <main className="mx-auto w-full max-w-[1600px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <PageHeader />

        {/* =================================================
            PROFILE HERO
        ================================================= */}

        <ProfileHero
          user={user}
          roleName={roleName}
          roleSlug={roleSlug}
          employeeCode={employeeCode}
          accountStatus={accountStatus}
          emailVerified={emailVerified}
          departmentName={departmentName}
          designationName={designationName}
          joiningDate={joiningDate}
        />

        {/* =================================================
            SUMMARY CARDS - FULL WIDTH
        ================================================= */}

        <div className="mt-6 grid w-full gap-4 sm:grid-cols-2 lg:grid-cols-4">

          <SummaryCard
            icon={Shield}
            title="Role"
            value={roleName}
            subtitle={roleSlug !== "N/A" ? roleSlug : "Assigned role"}
            iconClass="bg-amber-50 text-amber-600"
          />

          <SummaryCard
            icon={KeyRound}
            title="Permissions"
            value={permissions.length}
            subtitle={
              permissions.length === 1
                ? "Permission assigned"
                : "Permissions assigned"
            }
            iconClass="bg-blue-50 text-blue-600"
          />

          <SummaryCard
            icon={accountStatus === "Active" ? CheckCircle : XCircle}
            title="Account Status"
            value={accountStatus}
            subtitle="System account"
            iconClass={
              accountStatus === "Active"
                ? "bg-emerald-50 text-emerald-600"
                : "bg-red-50 text-red-600"
            }
          />

          <SummaryCard
            icon={BriefcaseBusiness}
            title="Employment"
            value={formatStatus(employmentStatus)}
            subtitle={
              joiningDate
                ? `Joined ${formatDate(joiningDate)}`
                : "Employment status"
            }
            iconClass="bg-violet-50 text-violet-600"
          />
        </div>

        {/* =================================================
            ALL SECTIONS FULL WIDTH
        ================================================= */}

        <div className="mt-6 w-full space-y-6">

          {/* =================================================
              PERSONAL INFORMATION
          ================================================= */}

          <ProfileSection
            icon={User}
            title="Personal Information"
            // description="Basic personal and contact information"
            action={
              <Link
                to="/profile/edit"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-amber-300 hover:bg-amber-50 hover:text-amber-700"
              >
                <Pencil size={15} />
                Edit Profile
              </Link>
            }
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

              <ProfileField
                icon={User}
                label="Full Name"
                value={user.name}
              />

              <ProfileField
                icon={Mail}
                label="Email Address"
                value={user.email}
                verified={emailVerified}
              />

              <ProfileField
                icon={Phone}
                label="Phone Number"
                value={user.phone}
              />

              <ProfileField
                icon={CircleUserRound}
                label="Gender"
                value={user.gender}
              />

              <ProfileField
                icon={CalendarDays}
                label="Date of Birth"
                value={formatDate(user.dob)}
              />

              <ProfileField
                icon={Fingerprint}
                label="User ID"
                value={user.id}
              />
            </div>
          </ProfileSection>

          {/* =================================================
              EMPLOYMENT INFORMATION
          ================================================= */}

          <ProfileSection
            icon={BriefcaseBusiness}
            title="Employment Information"
            // description="Your organization and employment details"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

              <ProfileField
                icon={Hash}
                label="Employee Code"
                value={employeeCode}
              />

              <ProfileField
                icon={Building2}
                label="Department"
                value={departmentName}
              />

              <ProfileField
                icon={BriefcaseBusiness}
                label="Designation"
                value={designationName}
              />

              <ProfileField
                icon={Users}
                label="Reporting Manager"
                value={managerName}
              />

              <ProfileField
                icon={CalendarCheck}
                label="Joining Date"
                value={formatDate(joiningDate)}
              />

              <ProfileField
                icon={Activity}
                label="Employment Status"
                value={formatStatus(employmentStatus)}
              />
            </div>
          </ProfileSection>

          {/* =================================================
              ROLE & PERMISSIONS
          ================================================= */}

          <ProfileSection
            icon={ShieldCheck}
            title="Role & Permissions"
            // description="Access level and permissions assigned to your account"
          >
            {/* Role information */}

            <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2">

              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <div className="flex items-start gap-4">

                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                    <Shield size={21} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Assigned Role
                    </p>

                    <p className="mt-1 text-lg font-bold text-slate-900">
                      {roleName}
                    </p>

                    <p className="mt-1 text-sm text-slate-500">
                      {roleSlug !== "N/A"
                        ? `Role code: ${roleSlug}`
                        : "System assigned role"}
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <div className="flex items-start gap-4">

                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                    <KeyRound size={21} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Total Permissions
                    </p>

                    <p className="mt-1 text-lg font-bold text-slate-900">
                      {permissions.length}
                    </p>

                    <p className="mt-1 text-sm text-slate-500">
                      Access permissions assigned
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Permissions */}

            {permissions.length > 0 ? (
              <div>
                <div className="mb-4 flex items-center justify-between gap-4">
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">
                      Permission List
                    </h4>

                    <p className="mt-1 text-xs text-slate-500">
                      Permissions available for your account
                    </p>
                  </div>

                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                    {permissions.length} total
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {permissions.map((permission, index) => {
                    const permissionName =
                      typeof permission === "string"
                        ? permission
                        : permission?.name ||
                          permission?.slug ||
                          permission?.code ||
                          "Permission";

                    return (
                      <PermissionItem
                        key={
                          permission?.id ||
                          permission?.slug ||
                          permissionName ||
                          index
                        }
                        name={permissionName}
                      />
                    );
                  })}
                </div>
              </div>
            ) : (
              <EmptyState
                icon={Lock}
                title="No permissions assigned"
                // description="No specific permissions are currently assigned to this account."
              />
            )}
          </ProfileSection>

          {/* =================================================
              ACCOUNT & SECURITY
          ================================================= */}

          <ProfileSection
            icon={Lock}
            title="Account & Security"
            // description="Manage your account settings and security"
          >
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">

              <SecurityLink
                to="/settings"
                icon={Settings}
                title="Account Settings"
                // description="Manage preferences"
              />

              <SecurityLink
                to="/profile/edit"
                icon={Pencil}
                title="Edit Profile"
                // description="Update information"
              />

              <SecurityLink
                to="/change-password"
                icon={KeyRound}
                title="Change Password"
                // description="Update your password"
              />

              <SecurityLink
                to="/activity"
                icon={Activity}
                title="Login Activity"
                // description="Review account activity"
              />
            </div>
          </ProfileSection>

          {/* =================================================
              ACCOUNT STATUS
          ================================================= */}

          <ProfileSection
            icon={Activity}
            title="Account Status"
            // description="Current status and account verification"
          >
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">

              <AccountStatus
                icon={
                  accountStatus === "Active"
                    ? CheckCircle
                    : XCircle
                }
                title="Account"
                value={accountStatus}
                active={accountStatus === "Active"}
              />

              <AccountStatus
                icon={emailVerified ? CheckCircle : XCircle}
                title="Email Verification"
                value={
                  emailVerified
                    ? "Verified"
                    : "Not Verified"
                }
                active={emailVerified}
              />

              <AccountStatus
                icon={UserCheck}
                title="Employment"
                value={formatStatus(employmentStatus)}
                active={
                  String(employmentStatus).toLowerCase() ===
                  "active"
                }
              />
            </div>
          </ProfileSection>

          {/* =================================================
              HRMS MODULES
          ================================================= */}

          <ProfileSection
            icon={Building2}
            title="HRMS Modules"
            // description="Quick access to commonly used HRMS modules"
          >
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">

              <ModuleLink
                to="/attendance"
                icon={Clock3}
                title="Attendance"
                // description="View attendance"
              />

              <ModuleLink
                to="/leaves"
                icon={CalendarDays}
                title="Leaves"
                // description="Manage leave requests"
              />

              <ModuleLink
                to="/payroll"
                icon={Wallet}
                title="Payroll"
                // description="View payroll information"
              />

              <ModuleLink
                to="/employees"
                icon={Users}
                title="Employees"
                // description="Employee directory"
              />
            </div>
          </ProfileSection>
        </div>

        {/* =================================================
            FOOTER
        ================================================= */}

        <div className="mt-8 border-t border-slate-200 py-6 text-center">
          <p className="text-xs text-slate-400">
            HRMS Portal • Profile & Account Management
          </p>
        </div>
      </main>
    </div>
  );
};

/* =========================================================
   PAGE HEADER
========================================================= */

const PageHeader = () => {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">

      <div>
        {/* <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-600">
          <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
          Account
        </div> */}

        <h6 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          My Profile
        </h6>
      </div>

      <Link
        to="/settings"
        className="inline-flex w-fit items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-amber-300 hover:bg-amber-50 hover:text-amber-700"
      >
        <Settings size={17} />
        Settings
      </Link>
    </div>
  );
};

/* =========================================================
   PROFILE HERO
========================================================= */

const ProfileHero = ({
  user,
  roleName,
  roleSlug,
  employeeCode,
  accountStatus,
  emailVerified,
  departmentName,
  designationName,
  joiningDate,
}) => {
  return (
    <section className="relative mt-6 w-full overflow-hidden rounded-3xl border border-amber-100/70 bg-gradient-to-br from-white via-amber-50/70 to-slate-100 shadow-[0_20px_60px_-20px_rgba(15,23,42,0.25)]">
      {/* =================================================
          BLURRED DECORATIVE BACKGROUND
      ================================================= */}

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Top-right amber glow */}
        <div className="absolute -right-20 -top-28 h-80 w-80 rounded-full bg-amber-300/30 blur-3xl" />

        {/* Bottom-left slate glow */}
        <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-slate-300/30 blur-3xl" />

        {/* Center soft glow */}
        <div className="absolute left-1/3 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-yellow-100/30 blur-3xl" />

        {/* Subtle gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/60 via-transparent to-amber-100/20" />
      </div>

      {/* =================================================
          HERO CONTENT
      ================================================= */}

      <div className="relative p-5 sm:p-7 lg:p-8">
        <div className="flex flex-col gap-7 xl:flex-row xl:items-center xl:justify-between">
          {/* =================================================
              USER IDENTITY
          ================================================= */}

          <div className="flex min-w-0 flex-col gap-5 sm:flex-row sm:items-center">
            {/* Avatar */}

            <div className="relative shrink-0">
              {/* Avatar glow */}
              <div className="absolute inset-0 rounded-3xl bg-amber-400/30 blur-xl" />

              <div className="relative flex h-24 w-24 items-center justify-center rounded-3xl border-4 border-white/80 bg-gradient-to-br from-amber-200 via-amber-100 to-white text-3xl font-bold text-amber-700 shadow-[0_12px_30px_-10px_rgba(245,158,11,0.5)] sm:h-28 sm:w-28 sm:text-4xl">
                {getInitials(user.name)}
              </div>

              {/* Online status */}
              <span
                className={`absolute bottom-1 right-1 h-5 w-5 rounded-full border-4 border-white shadow-sm ${
                  accountStatus === "Active" ? "bg-emerald-500" : "bg-red-500"
                }`}
              />
            </div>

            {/* User information */}

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="truncate text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  {user.name || "User"}
                </h2>

                <StatusBadge status={accountStatus} />
              </div>

              {/* Email + Phone */}

              <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-500">
                <span className="inline-flex items-center gap-2">
                  <Mail size={15} className="text-slate-400" />

                  <span className="break-all">{user.email || "N/A"}</span>
                </span>

                {user.phone && (
                  <span className="inline-flex items-center gap-2">
                    <Phone size={15} className="text-slate-400" />
                    {user.phone}
                  </span>
                )}
              </div>

              {/* Tags */}

              <div className="mt-4 flex flex-wrap gap-2">
                {/* Role */}
                <span className="inline-flex items-center gap-2 rounded-full border border-amber-200/70 bg-white/70 px-3 py-1.5 text-xs font-semibold text-amber-700 shadow-sm backdrop-blur-sm">
                  <Shield size={13} />
                  {roleName}
                </span>

                {/* Employee Code */}
                <span className="inline-flex items-center gap-2 rounded-full border border-slate-200/70 bg-white/70 px-3 py-1.5 text-xs font-semibold text-slate-600 shadow-sm backdrop-blur-sm">
                  <Hash size={13} />
                  {employeeCode}
                </span>

                {/* Verified */}
                {emailVerified && (
                  <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200/70 bg-white/70 px-3 py-1.5 text-xs font-semibold text-emerald-700 shadow-sm backdrop-blur-sm">
                    <CheckCircle size={13} />
                    Email Verified
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* =================================================
              HERO STATS
          ================================================= */}

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:min-w-[540px]">
            <HeroStat
              icon={Fingerprint}
              label="User ID"
              value={user.id || "N/A"}
            />

            <HeroStat
              icon={Building2}
              label="Department"
              value={departmentName}
            />

            <HeroStat
              icon={BriefcaseBusiness}
              label="Designation"
              value={designationName}
            />

            <HeroStat
              icon={CalendarCheck}
              label="Joined"
              value={formatDate(joiningDate)}
            />

            <HeroStat icon={Shield} label="Role Code" value={roleSlug} />

            <HeroStat
              icon={Activity}
              label="Employment"
              value={formatStatus(
                user.employee?.status ||
                  user.employee?.employment_status ||
                  "N/A",
              )}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

/* =========================================================
   HERO STAT
========================================================= */

const HeroStat = ({ icon: Icon, label, value }) => {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white/80 p-4 backdrop-blur-sm">
      <div className="flex items-center gap-3">

        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
          <Icon size={17} />
        </div>

        <div className="min-w-0">
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
            {label}
          </p>

          <p className="mt-0.5 truncate text-sm font-bold text-slate-800">
            {value || "N/A"}
          </p>
        </div>
      </div>
    </div>
  );
};

/* =========================================================
   STATUS BADGE
========================================================= */

const StatusBadge = ({ status }) => {
  const active = status === "Active";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold ${
        active
          ? "bg-emerald-50 text-emerald-700"
          : "bg-red-50 text-red-700"
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          active ? "bg-emerald-500" : "bg-red-500"
        }`}
      />

      {status}
    </span>
  );
};

/* =========================================================
   SUMMARY CARD
========================================================= */

const SummaryCard = ({
  icon: Icon,
  title,
  value,
  subtitle,
  iconClass,
}) => {
  return (
    <div className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md">

      <div className="flex items-start justify-between gap-4">

        <div className="min-w-0">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
            {title}
          </p>
    
          <p className="mt-2 truncate text-xl font-bold text-slate-900">
            {value}
          </p>

          {/* <p className="mt-1 truncate text-xs text-slate-500">
            {subtitle}
          </p> */}
        </div>

        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${iconClass}`}
        >
          <Icon size={20} />
        </div>
      </div>
    </div>
  );
};

/* =========================================================
   PROFILE SECTION
========================================================= */

const ProfileSection = ({
  icon: Icon,
  title,
  description,
  action,
  children,
}) => {
  return (
    <section className="w-full overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">

      <div className="flex flex-col gap-4 border-b border-slate-100 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-7">

        <div className="flex min-w-0 items-center gap-3">

          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
            <Icon size={20} />
          </div>

          <div className="min-w-0">
            <h3 className="text-base font-bold text-slate-900 sm:text-lg">
              {title}
            </h3>

            <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
              {description}
            </p>
          </div>
        </div>

        {action}
      </div>

      <div className="p-5 sm:p-6 lg:p-7">
        {children}
      </div>
    </section>
  );
};

/* =========================================================
   PROFILE FIELD
========================================================= */

const ProfileField = ({
  icon: Icon,
  label,
  value,
  verified = false,
}) => {
  return (
    <div className="group rounded-2xl border border-slate-200 bg-slate-50/60 p-4 transition hover:border-amber-200 hover:bg-amber-50/30">

      <div className="flex items-start gap-3">

        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-slate-500 shadow-sm ring-1 ring-slate-200">
          <Icon size={16} />
        </div>

        <div className="min-w-0 flex-1">

          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            {label}
          </p>

          <div className="mt-1 flex items-center gap-2">
            <p className="break-words text-sm font-semibold text-slate-800">
              {value || "N/A"}
            </p>

            {verified && (
              <CheckCircle
                size={15}
                className="shrink-0 text-emerald-500"
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

/* =========================================================
   PERMISSION ITEM
========================================================= */

const PermissionItem = ({ name }) => {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-emerald-200 hover:bg-emerald-50/30">

      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
        <CheckCircle size={17} />
      </div>

      <div className="min-w-0">
        <p className="break-words text-sm font-semibold text-slate-800">
          {name}
        </p>

        <p className="mt-0.5 text-[11px] text-slate-400">
          Access granted
        </p>
      </div>
    </div>
  );
};

/* =========================================================
   SECURITY LINK
========================================================= */

const SecurityLink = ({
  to,
  icon: Icon,
  title,
  description,
}) => {
  return (
    <Link
      to={to}
      className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 transition hover:-translate-y-0.5 hover:border-amber-300 hover:bg-amber-50/40 hover:shadow-sm"
    >
      <div className="flex min-w-0 items-center gap-3">

        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600 transition group-hover:bg-amber-100 group-hover:text-amber-700">
          <Icon size={18} />
        </div>

        <div className="min-w-0">
          <p className="truncate text-sm font-bold text-slate-800">
            {title}
          </p>

          <p className="mt-0.5 truncate text-xs text-slate-500">
            {description}
          </p>
        </div>
      </div>

      <ChevronRight
        size={17}
        className="shrink-0 text-slate-300 transition group-hover:translate-x-0.5 group-hover:text-amber-600"
      />
    </Link>
  );
};

/* =========================================================
   ACCOUNT STATUS
========================================================= */

const AccountStatus = ({
  icon: Icon,
  title,
  value,
  active,
}) => {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50/60 p-5">

      <div
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
          active
            ? "bg-emerald-50 text-emerald-600"
            : "bg-red-50 text-red-600"
        }`}
      >
        <Icon size={20} />
      </div>

      <div className="min-w-0">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
          {title}
        </p>

        <p
          className={`mt-1 truncate text-sm font-bold ${
            active
              ? "text-emerald-700"
              : "text-red-700"
          }`}
        >
          {value}
        </p>
      </div>
    </div>
  );
};

/* =========================================================
   MODULE LINK
========================================================= */

const ModuleLink = ({
  to,
  icon: Icon,
  title,
  description,
}) => {
  return (
    <Link
      to={to}
      className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 transition hover:-translate-y-0.5 hover:border-amber-300 hover:bg-amber-50/40 hover:shadow-sm"
    >
      <div className="flex min-w-0 items-center gap-3">

        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600 transition group-hover:bg-amber-100">
          <Icon size={18} />
        </div>

        <div className="min-w-0">
          <p className="truncate text-sm font-bold text-slate-800">
            {title}
          </p>

          <p className="mt-0.5 truncate text-xs text-slate-500">
            {description}
          </p>
        </div>
      </div>

      <ArrowUpRight
        size={17}
        className="shrink-0 text-slate-300 transition group-hover:text-amber-600"
      />
    </Link>
  );
};

/* =========================================================
   EMPTY STATE
========================================================= */

const EmptyState = ({
  icon: Icon,
  title,
  description,
}) => {
  return (
    <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50/70 p-8 text-center">

      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-slate-400 shadow-sm ring-1 ring-slate-200">
        <Icon size={21} />
      </div>

      <h4 className="mt-4 text-sm font-bold text-slate-800">
        {title}
      </h4>

      <p className="mx-auto mt-1 max-w-md text-xs leading-5 text-slate-500">
        {description}
      </p>
    </div>
  );
};

/* =========================================================
   PROFILE SKELETON
========================================================= */

const ProfileSkeleton = () => {
  return (
    <main className="mx-auto w-full max-w-[1600px] animate-pulse px-4 py-6 sm:px-6 lg:px-8 lg:py-8">

      {/* Header */}

      <div className="space-y-3">
        <div className="h-3 w-20 rounded bg-slate-200" />
        <div className="h-8 w-48 rounded bg-slate-200" />
        <div className="h-4 w-full max-w-xl rounded bg-slate-200" />
      </div>

      {/* Hero */}

      <div className="mt-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-6 xl:flex-row">

          <div className="flex items-center gap-5">
            <div className="h-28 w-28 shrink-0 rounded-3xl bg-slate-200" />

            <div className="space-y-3">
              <div className="h-7 w-56 rounded bg-slate-200" />
              <div className="h-4 w-72 rounded bg-slate-200" />
              <div className="h-7 w-48 rounded-full bg-slate-200" />
            </div>
          </div>

          <div className="grid flex-1 grid-cols-2 gap-3 sm:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div
                key={item}
                className="h-20 rounded-2xl bg-slate-100"
              />
            ))}
          </div>
        </div>
      </div>

      {/* Summary */}

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[1, 2, 3, 4].map((item) => (
          <div
            key={item}
            className="h-32 rounded-2xl bg-white ring-1 ring-slate-200"
          />
        ))}
      </div>

      {/* Sections */}

      <div className="mt-6 space-y-6">

        {[1, 2, 3, 4, 5, 6].map((item) => (
          <div
            key={item}
            className="rounded-3xl bg-white p-6 ring-1 ring-slate-200"
          >
            <div className="h-6 w-48 rounded bg-slate-200" />

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((subItem) => (
                <div
                  key={subItem}
                  className="h-20 rounded-2xl bg-slate-100"
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </main>
  );
};

export default Profile;