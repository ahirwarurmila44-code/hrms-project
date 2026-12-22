import {
  ArrowUpRight,
} from "lucide-react";

import Card from "./Card";

const themes = {
  blue: {
    icon: "bg-blue-100 text-blue-600",
    accent: "bg-blue-500",
    glow: "bg-blue-500",
  },

  violet: {
    icon: "bg-violet-100 text-violet-600",
    accent: "bg-violet-500",
    glow: "bg-violet-500",
  },

  emerald: {
    icon: "bg-emerald-100 text-emerald-600",
    accent: "bg-emerald-500",
    glow: "bg-emerald-500",
  },

  amber: {
    icon: "bg-amber-100 text-amber-600",
    accent: "bg-amber-500",
    glow: "bg-amber-500",
  },

  rose: {
    icon: "bg-rose-100 text-rose-600",
    accent: "bg-rose-500",
    glow: "bg-rose-500",
  },

  violet: {
    icon: "bg-violet-100 text-violet-600",
    accent: "bg-violet-500",
    glow: "bg-violet-500",
  },
};

const StatCard = ({
  title,
  value,
  description,
  icon: Icon,
  theme = "blue",
  trend,
  trendType = "positive",
  to,
}) => {
  const currentTheme =
    themes[theme] || themes.blue;

  const trendStyles = {
    positive: "bg-emerald-50 text-emerald-600",
    warning: "bg-amber-50 text-amber-600",
    negative: "bg-rose-50 text-rose-600",
    neutral: "bg-slate-100 text-slate-600",
  };

  return (
    <Card
      variant="glass"
      padding="lg"
      hover
      clickable={!!to}
      to={to}
      className="hover:-translate-y-1 hover:shadow-xl"
    >
      {/* Glow */}

      <div
        className={`
          pointer-events-none
          absolute
          -right-10
          -top-10
          h-28
          w-28
          rounded-full
          ${currentTheme.glow}
          opacity-[0.05]
          blur-2xl
          transition
          group-hover:opacity-[0.12]
        `}
      />

      <div className="relative">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-sm font-medium text-slate-500">
              {title}
            </p>

            <p className="mt-2 truncate text-3xl font-bold tracking-tight text-slate-950">
              {value}
            </p>
          </div>

          <div
            className={`
              flex
              h-11
              w-11
              shrink-0
              items-center
              justify-center
              rounded-xl
              ${currentTheme.icon}
              ring-1
              ring-inset
              ring-white/60
              transition
              group-hover:scale-110
            `}
          >
            {Icon && (
              <Icon className="h-5 w-5" />
            )}
          </div>
        </div>

        <div className="mt-5 flex min-h-[24px] items-center justify-between gap-3">
          <p className="truncate text-xs text-slate-500">
            {description}
          </p>

          {trend ? (
            <span
              className={`
                shrink-0
                rounded-full
                px-2
                py-1
                text-[10px]
                font-semibold
                ${
                  trendStyles[trendType] ||
                  trendStyles.neutral
                }
              `}
            >
              {trend}
            </span>
          ) : (
            <ArrowUpRight className="h-4 w-4 text-slate-300 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-slate-700" />
          )}
        </div>
      </div>

      {/* Bottom Accent */}

      <div
        className={`
          absolute
          bottom-0
          left-0
          h-[3px]
          w-full
          origin-left
          scale-x-0
          ${currentTheme.accent}
          transition-transform
          duration-300
          group-hover:scale-x-100
        `}
      />
    </Card>
  );
};

export default StatCard;