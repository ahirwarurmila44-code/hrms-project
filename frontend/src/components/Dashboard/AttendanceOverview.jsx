const data = [
    { day: "Mon", value: 92 },
    { day: "Tue", value: 88 },
    { day: "Wed", value: 95 },
    { day: "Thu", value: 91 },
    { day: "Fri", value: 86 },
    { day: "Sat", value: 70 },
];

const AttendanceOverview = () => {

    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

            <div className="flex items-center justify-between">

                <div>
                    <h2 className="font-semibold text-slate-900">
                        Attendance Overview
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                        Organization attendance performance
                    </p>
                </div>

                <select className="rounded-lg border border-slate-200 px-3 py-2 text-sm">
                    <option>This Week</option>
                    <option>This Month</option>
                </select>

            </div>

            <div className="mt-8 flex h-64 items-end gap-3 md:gap-6">

                {data.map((item) => (

                    <div
                        key={item.day}
                        className="flex flex-1 flex-col items-center gap-2"
                    >

                        <span className="text-xs font-semibold text-slate-500">
                            {item.value}%
                        </span>

                        <div className="flex h-48 w-full items-end">

                            <div
                                className="w-full rounded-t-lg bg-blue-500 transition hover:bg-blue-600"
                                style={{
                                    height: `${item.value}%`,
                                }}
                            />

                        </div>

                        <span className="text-xs text-slate-500">
                            {item.day}
                        </span>

                    </div>

                ))}

            </div>

        </div>
    );
};

export default AttendanceOverview;