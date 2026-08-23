import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import DashboardLayout from "../../layouts/DashboardLayout";
import EmployeeForm from "../../components/Employee/EmployeeForm";
import employeeService from "../../services/employeeService";

export default function EmployeeEdit() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [employee, setEmployee] = useState(null);

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadEmployee();
    }, [id]);

    const loadEmployee = async () => {
        try {

            const response = await employeeService.getEmployee(id);
                console.log(response.data.data);
            setEmployee(response.data.data);

        } catch (error) {

            alert(
                error.response?.data?.message ||
                "Unable to load employee."
            );

            navigate("/employees");

        } finally {

            setLoading(false);

        }
    };

    return (
        <DashboardLayout>

            <div className="space-y-6">

                <div className="bg-white rounded-lg shadow px-3 py-6">

                    <h4 className="text-3xl font-bold mb-6">
                        Edit Employee
                    </h4>

                    {loading ? (
                        <div className="text-center py-10">
                            Loading Employee...
                        </div>
                    ) : (
                        <EmployeeForm
                            employee={employee}
                            isEdit={true}
                        />
                    )}

                </div>

            </div>

        </DashboardLayout>
    );
}