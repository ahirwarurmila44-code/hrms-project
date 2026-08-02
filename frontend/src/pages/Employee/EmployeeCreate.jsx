import DashboardLayout from "../../layouts/DashboardLayout";
import EmployeeForm from "../../components/Employee/EmployeeForm";

export default function EmployeeCreate() {

    return (

        <DashboardLayout>

            <div className="bg-white p-6 rounded-lg shadow">

                <h1 className="text-3xl font-bold">

                    Add Employee

                </h1>

                <p className="text-gray-500 mb-6">

                    Create a new employee

                </p>

                <EmployeeForm />

            </div>

        </DashboardLayout>

    );

}