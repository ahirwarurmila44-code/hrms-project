import { useParams, useNavigate } from "react-router-dom";
import useEmployee from "../../hooks/useEmployee";
import EmployeeProfile from "../../components/Employee/EmployeeProfile";
// import EmployeeDetails from "../../components/Employee/EmployeeDetails";

export default function EmployeeView() {

    const { id } = useParams();
    const navigate = useNavigate();

    const {
        employee,
        loading,
    } = useEmployee(id);

    if (loading) {
        return <p>Loading...</p>;
    }

    if (!employee) {
        return <p>Employee not found.</p>;
    }

    return (

        <div className="space-y-5">

            <div className="flex justify-between">

                <h1 className="text-3xl font-bold">
                    Employee Details
                </h1>
                {/* <EmployeeDetails employee={employee} /> */}
                <div className="space-x-2">

                    <button
                        onClick={() => navigate(-1)}
                        className="px-4 py-2 border rounded-lg"
                    >
                        Back
                    </button>

                    <button
                        onClick={() =>
                            navigate(`/employees/edit/${employee.id}`)
                        }
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg"
                    >
                        Edit
                    </button>

                </div>

            </div>

            <EmployeeProfile employee={employee} />

        </div>

    );
}