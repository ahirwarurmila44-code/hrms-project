import { MoreHorizontal } from "lucide-react";

const employees = [
    {
        name: "Rahul Sharma",
        designation: "Senior Developer",
        department: "Engineering",
        initials: "RS",
    },
    {
        name: "Priya Singh",
        designation: "HR Executive",
        department: "Human Resources",
        initials: "PS",
    },
    {
        name: "Amit Verma",
        designation: "Accountant",
        department: "Finance",
        initials: "AV",
    },
    {
        name: "Neha Patel",
        designation: "UI/UX Designer",
        department: "Design",
        initials: "NP",
    },
];

const RecentEmployees = () => {

    return (
        <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">

            <div className="flex items-center justify-between border-b border-slate-100 p-6">

                <div>

                    <h2 className="font-semibold text-slate-900">
                        Recent Employees
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                        Latest employee records
                    </p>

                </div>

                <button className="text-sm font-medium text-blue-600">
                    View All
                </button>

            </div>

            <div className="divide-y divide-slate-100">

                {employees.map((employee) => (

                    <div
                        key={employee.name}
                        className="flex items-center justify-between p-5"
                    >

                        <div className="flex items-center gap-3">

                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-sm font-semibold text-blue-600">
                                {employee.initials}
                            </div>

                            <div>

                                <p className="text-sm font-semibold text-slate-800">
                                    {employee.name}
                                </p>

                                <p className="text-xs text-slate-500">
                                    {employee.designation}
                                </p>

                            </div>

                        </div>

                        <div className="hidden md:block">

                            <p className="text-sm text-slate-600">
                                {employee.department}
                            </p>

                            <span className="text-xs text-emerald-600">
                                Active
                            </span>

                        </div>

                        <button className="rounded-lg p-2 hover:bg-slate-100">
                            <MoreHorizontal size={18} />
                        </button>

                    </div>

                ))}

            </div>

        </div>
    );
};

export default RecentEmployees;