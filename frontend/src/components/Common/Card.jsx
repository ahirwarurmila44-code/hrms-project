import { forwardRef } from "react";
import { Link } from "react-router-dom";

/*
|--------------------------------------------------------------------------
| Card Variants
|--------------------------------------------------------------------------
*/

const variants = {
  default: {
    border: "border-amber-300/70",
    background: "bg-white/40 backdrop-blur-xl",
    hover: "hover:border-amber-400 hover:bg-white/50 hover:shadow-amber-200/50",
  },

  glass: {
    border: "border-amber-300/70",
    background: "bg-white/30 backdrop-blur-2xl",
    hover: "hover:border-amber-400 hover:bg-white/40 hover:shadow-amber-200/50",
  },

  blue: {
    border: "border-amber-300/70",
    background: "bg-white/35 backdrop-blur-xl",
    hover: "hover:border-blue-400 hover:bg-white/45 hover:shadow-blue-200/50",
  },

  violet: {
    border: "border-amber-300/70",
    background: "bg-white/35 backdrop-blur-xl",
    hover:
      "hover:border-violet-400 hover:bg-white/45 hover:shadow-violet-200/50",
  },

  emerald: {
    border: "border-amber-300/70",
    background: "bg-white/35 backdrop-blur-xl",
    hover:
      "hover:border-emerald-400 hover:bg-white/45 hover:shadow-emerald-200/50",
  },

  amber: {
    border: "border-amber-300/70",
    background: "bg-white/35 backdrop-blur-xl",
    hover: "hover:border-amber-400 hover:bg-white/45 hover:shadow-amber-200/50",
  },

  rose: {
    border: "border-amber-300/70",
    background: "bg-white/35 backdrop-blur-xl",
    hover: "hover:border-rose-400 hover:bg-white/45 hover:shadow-rose-200/50",
  },
};

/*
|--------------------------------------------------------------------------
| Base Card
|--------------------------------------------------------------------------
*/

const Card = forwardRef(
  (
    {
      children,
      variant = "default",
      padding = "md",
      hover = false,
      clickable = false,
      to,
      onClick,
      className = "",
      ...props
    },
    ref,
  ) => {
    const currentVariant = variants[variant] || variants.default;

    const paddingStyles = {
      none: "",
      sm: "p-4",
      md: "p-5",
      lg: "p-6",
      xl: "p-7",
    };

    const classes = `
      group
      relative
      overflow-hidden
      rounded-2xl
      border
      ${currentVariant.border}
      ${currentVariant.background}
      ${hover ? currentVariant.hover : ""}
      ${paddingStyles[padding]}
      shadow-lg
      shadow-slate-900/5
      transition-all
      duration-300
      ${clickable ? "cursor-pointer" : ""}
      ${className}
    `;

    if (to) {
      return (
        <Link ref={ref} to={to} className={classes} {...props}>
          {children}
        </Link>
      );
    }

    if (onClick) {
      return (
        <button
          ref={ref}
          type="button"
          onClick={onClick}
          className={`${classes} w-full text-left`}
          {...props}
        >
          {children}
        </button>
      );
    }

    return (
      <div ref={ref} className={classes} {...props}>
        {children}
      </div>
    );
  },
);

Card.displayName = "Card";

/*
|--------------------------------------------------------------------------
| Card Header
|--------------------------------------------------------------------------
*/

const CardHeader = ({
  title,
  description,
  icon: Icon,
  action,
  className = "",
}) => {
  return (
    <div className={`flex items-start justify-between gap-4 ${className}`}>
      <div className="flex min-w-0 items-center gap-3">
        {Icon && (
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/50 text-slate-600 shadow-sm ring-1 ring-inset ring-white/60">
            <Icon className="h-5 w-5" />
          </div>
        )}

        <div className="min-w-0">
          {title && (
            <h3 className="truncate text-base font-bold text-slate-900">
              {title}
            </h3>
          )}

          {description && (
            <p className="mt-1 text-xs leading-5 text-slate-500">
              {description}
            </p>
          )}
        </div>
      </div>

      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
};

/*
|--------------------------------------------------------------------------
| Card Body
|--------------------------------------------------------------------------
*/

const CardBody = ({ children, className = "" }) => {
  return <div className={`mt-5 ${className}`}>{children}</div>;
};

/*
|--------------------------------------------------------------------------
| Card Footer
|--------------------------------------------------------------------------
*/

const CardFooter = ({ children, className = "" }) => {
  return (
    <div
      className={`
        mt-5
        border-t
        border-white/50
        pt-4
        ${className}
      `}
    >
      {children}
    </div>
  );
};

/*
|--------------------------------------------------------------------------
| Exports
|--------------------------------------------------------------------------
*/

export { CardHeader, CardBody, CardFooter };

export default Card;
