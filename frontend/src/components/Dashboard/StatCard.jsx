const StatCard = ({
    title,
    value,
    icon,
    description,
    trend,
    trendType = "neutral",
}) => {
    const trendClasses = {
        positive: "text-green-600 bg-green-50",
        negative: "text-red-600 bg-red-50",
        neutral: "text-gray-600 bg-gray-50",
    };

    return (
        <div className="rounded-xl bg-white p-5 shadow-sm transition hover:shadow-md">
            <div className="flex items-start justify-between">

                {/* Content */}
                <div>
                    <p className="text-sm font-medium text-gray-500">
                        {title}
                    </p>

                    <h3 className="mt-2 text-2xl font-bold text-gray-800">
                        {value ?? 0}
                    </h3>

                    {description && (
                        <p className="mt-1 text-xs text-gray-500">
                            {description}
                        </p>
                    )}

                    {trend && (
                        <div className="mt-3">
                            <span
                                className={`inline-flex rounded-full px-2 py-1 text-xs font-medium ${
                                    trendClasses[trendType] ||
                                    trendClasses.neutral
                                }`}
                            >
                                {trend}
                            </span>
                        </div>
                    )}
                </div>

                {/* Icon */}
                {icon && (
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-xl">
                        {icon}
                    </div>
                )}

            </div>
        </div>
    );
};

export default StatCard;
{/* <StatCard
    title="Employees"
    value="245"
    icon={<Users />}
    growth="+15%"
/> */}
