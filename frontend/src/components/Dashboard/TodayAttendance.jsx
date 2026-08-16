import {
    CheckCircle2,
    Clock3,
    XCircle,
    CalendarDays,
} from "lucide-react";

const TodayAttendance = () => {

    const stats = [
        {
            title: "Present",
            value: "218",
            icon: CheckCircle2,
            className: "text-emerald-600 bg-emerald-50",
        },
        {
            title: "Late",
            value: "18",
            icon: Clock3,
            className: "text-amber-600 bg-amber-50",
        },
        {
            title: "Absent",
            value: "12",
            icon: XCircle,
            className: "text-red-600 bg-red-50",
        },
        {
            title: "On Leave",
            value: "12",
            icon: CalendarDays,
            className: "text-blue-600 bg-blue-50",
        },
    ];

    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

            <div className="mb-6">

                <h2 className="font-semibold text-slate-900">
                    Today's Attendance
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                    Attendance summary for today
                </p>

            </div>

            <div className="grid grid-cols-2 gap-4">

                {stats.map((stat) => {

                    const Icon = stat.icon;

                    return (
                        <div
                            key={stat.title}
                            className="rounded-xl border border-slate-100 p-4"
                        >

                            <div className="flex items-center gap-3">

                                <div
                                    className={`flex h-10 w-10 items-center justify-center rounded-lg ${stat.className}`}
                                >
                                    <Icon size={19} />
                                </div>

                                <div>

                                    <p className="text-xs text-slate-500">
                                        {stat.title}
                                    </p>

                                    <p className="text-xl font-bold text-slate-900">
                                        {stat.value}
                                    </p>

                                </div>

                            </div>

                        </div>
                    );
                })}

            </div>

            <button className="mt-5 w-full rounded-xl border border-slate-200 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50">
                View Attendance
            </button>

        </div>
    );
};

export default TodayAttendance;