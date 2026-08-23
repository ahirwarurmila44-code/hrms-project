import {
    Clock,
    FileText,
    Wallet,
    UserPlus,
    ArrowRight,
} from "lucide-react";

const approvals = [
    {
        title: "Leave Requests",
        description: "Employees waiting for approval",
        count: 8,
        icon: FileText,
    },
    {
        title: "Attendance Corrections",
        description: "Attendance changes pending",
        count: 5,
        icon: Clock,
    },
    {
        title: "Payroll Review",
        description: "Payroll items requiring review",
        count: 2,
        icon: Wallet,
    },
    {
        title: "New Employees",
        description: "Profiles awaiting verification",
        count: 3,
        icon: UserPlus,
    },
];

const PendingApprovals = () => {

    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

            <div className="mb-5">

                <h2 className="font-semibold text-slate-900">
                    Pending Approvals
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                    Items requiring your attention
                </p>

            </div>

            <div className="space-y-3">

                {approvals.map((item) => {

                    const Icon = item.icon;

                    return (
                        <button
                            key={item.title}
                            className="flex w-full items-center justify-between rounded-xl border border-slate-100 p-3 text-left transition hover:border-blue-100 hover:bg-blue-50"
                        >

                            <div className="flex items-center gap-3">

                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                                    <Icon size={18} />
                                </div>

                                <div>

                                    <p className="text-sm font-semibold text-slate-800">
                                        {item.title}
                                    </p>

                                    <p className="text-xs text-slate-500">
                                        {item.description}
                                    </p>

                                </div>

                            </div>

                            <div className="flex items-center gap-2">

                                <span className="rounded-full bg-red-50 px-2.5 py-1 text-xs font-bold text-red-600">
                                    {item.count}
                                </span>

                                <ArrowRight
                                    size={16}
                                    className="text-slate-400"
                                />

                            </div>

                        </button>
                    );
                })}

            </div>

        </div>
    );
};

export default PendingApprovals;