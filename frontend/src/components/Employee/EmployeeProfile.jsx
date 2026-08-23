export default function EmployeeProfile({ employee }) {

    return (

        <div className="bg-white rounded-xl shadow p-6">

            <div className="flex gap-8">

                <img
                    src={
                        employee.photo_url
                            ? `http://127.0.0.1:8000/storage/${employee.photo_url}`
                            : "/avatar.png"
                    }
                    alt={employee.first_name}
                    className="w-40 h-40 rounded-full object-cover border"
                />

                <div className="grid grid-cols-2 gap-4 flex-1">

                    <Info label="Employee Code" value={employee.employee_code} />
                    <Info label="Name" value={`${employee.first_name} ${employee.last_name}`} />
                    <Info label="Email" value={employee.email} />
                    <Info label="Phone" value={employee.phone} />
                    <Info label="Gender" value={employee.gender} />
                    <Info label="Date of Birth" value={employee.dob} />
                    <Info label="Department" value={employee.department?.name} />
                    <Info label="Designation" value={employee.designation?.name} />
                    <Info label="Joining Date" value={employee.joining_date} />
                    <Info label="Status" value={employee.status} />
                    <Info label="Manager" value={
                        employee.manager
                            ? `${employee.manager.first_name} ${employee.manager.last_name}`
                            : "-"
                    } />

                </div>

            </div>

        </div>

    );
}

function Info({ label, value }) {
    return (
        <div>
            <p className="text-gray-500 text-sm">{label}</p>
            <p className="font-semibold">{value || "-"}</p>
        </div>
    );
}