const departments = [
    {
        name: "Engineering",
        employees: 86,
        percentage: 35,
    },
    {
        name: "Sales",
        employees: 52,
        percentage: 21,
    },
    {
        name: "Marketing",
        employees: 38,
        percentage: 15,
    },
    {
        name: "HR",
        employees: 28,
        percentage: 11,
    },
    {
        name: "Finance",
        employees: 24,
        percentage: 10,
    },
];

const DepartmentOverview = () => {

    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

            <div className="flex items-center justify-between">

                <div>

                    <h2 className="font-semibold text-slate-900">
                        Department Overview
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                        Employee distribution
                    </p>

                </div>

                <button className="text-sm font-medium text-blue-600">
                    View All
                </button>

            </div>

            <div className="mt-6 space-y-5">

                {departments.map((department) => (

                    <div key={department.name}>

                        <div className="mb-2 flex justify-between">

                            <span className="text-sm font-medium text-slate-700">
                                {department.name}
                            </span>

                            <span className="text-sm text-slate-500">
                                {department.employees}
                            </span>

                        </div>

                        <div className="h-2 rounded-full bg-slate-100">

                            <div
                                className="h-2 rounded-full bg-blue-500"
                                style={{
                                    width: `${department.percentage * 2.5}%`,
                                }}
                            />

                        </div>

                    </div>

                ))}

            </div>

        </div>
    );
};

export default DepartmentOverview;