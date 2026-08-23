export default function EmployeeDetails({ employee }) {

    return (

        <div className="bg-white rounded-lg shadow p-6">

            <div className="flex gap-6">

                <img
                    src={`http://127.0.0.1:8000/storage/${employee.photo}`}
                    alt=""
                    className="w-32 h-32 rounded-full object-cover"
                />

                <div>

                    <h2 className="text-2xl font-bold">
                        {employee.first_name} {employee.last_name}
                    </h2>

                    <p>{employee.employee_code}</p>

                    <p>{employee.email}</p>

                    <p>{employee.phone}</p>

                    <p>{employee.gender}</p>

                    <p>{employee.department?.name}</p>

                    <p>{employee.designation?.name}</p>

                    <p>{employee.status}</p>

                </div>

            </div>

        </div>

    );

}