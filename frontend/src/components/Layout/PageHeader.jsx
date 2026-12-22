import { Settings } from "lucide-react";
import { Link } from "react-router-dom";

const PageHeader = ({
  eyebrow = "Account",
  title = "My Profile",
  description = "View and manage your personal information, employment details, permissions, and account security.",
  actionLabel = "Settings",
  actionTo = "/settings",
  actionIcon: ActionIcon = Settings,
}) => {
  return (
    <div className="flex w-full flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      {/* Left Content */}
      <div className="min-w-0">
        {/* Eyebrow */}
        {eyebrow && (
          <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-600">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
            {eyebrow}
          </div>
        )}

        {/* Title */}
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          {title}
        </h1>

        {/* Description */}
        {description && (
          <p className="mt-1 max-w-3xl text-sm leading-6 text-slate-500 sm:text-base">
            {description}
          </p>
        )}
      </div>

      {/* Right Action */}
      {actionLabel && actionTo && (
        <Link
          to={actionTo}
          className="inline-flex w-fit shrink-0 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition-all duration-200 hover:border-amber-300 hover:bg-amber-50 hover:text-amber-700 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-amber-500/20"
        >
          <ActionIcon size={17} />
          {actionLabel}
        </Link>
      )}
    </div>
  );
};

export default PageHeader;
