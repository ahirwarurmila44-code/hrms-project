const QuickAction = ({
  title,
  description,
  icon,
  onClick,
  disabled = false,
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="w-full rounded-xl border border-gray-100 bg-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-50"
    >
      <div className="flex items-center gap-4">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-100 text-lg">
          {icon}
        </div>

        <div>
          <h3 className="font-semibold text-gray-800">{title}</h3>

          <p className="mt-1 text-xs text-gray-500">{description}</p>
        </div>
      </div>
    </button>
  );
};

export default QuickAction;
