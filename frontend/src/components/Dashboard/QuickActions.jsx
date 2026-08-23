import {
    UserPlus,
    CalendarCheck,
    FilePlus,
    Wallet,
} from "lucide-react";

const actions = [
    {
        title: "Add Employee",
        description: "Create employee profile",
        icon: UserPlus,
    },
    {
        title: "Mark Attendance",
        description: "Update today's attendance",
        icon: CalendarCheck,
    },
    {
        title: "Leave Request",
        description: "Review leave requests",
        icon: FilePlus,
    },
    {
        title: "Run Payroll",
        description: "Process monthly payroll",
        icon: Wallet,
    },
];

const QuickActions = () => {

    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

            <div className="mb-5">

                <h2 className="font-semibold text-slate-900">
                    Quick Actions
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                    Frequently used HR operations
                </p>

            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">

                {actions.map((action) => {

                    const Icon = action.icon;

                    return (
                        <button
                            key={action.title}
                            className="rounded-xl border border-slate-200 p-4 text-left transition hover:border-blue-200 hover:bg-blue-50"
                        >

                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                                <Icon size={19} />
                            </div>

                            <p className="mt-3 text-sm font-semibold text-slate-800">
                                {action.title}
                            </p>

                            <p className="mt-1 text-xs text-slate-500">
                                {action.description}
                            </p>

                        </button>
                    );
                })}

            </div>

        </div>
    );
};

export default QuickActions;