import DashboardLayout from "../../layouts/DashboardLayout";

import DepartmentForm
    from "../../components/Department/DepartmentForm";


export default function DepartmentCreate() {

    return (

        <DashboardLayout>

            <div className="p-6">

                <div className="bg-white rounded-lg shadow p-6">

                    <h1 className="text-2xl font-bold mb-6">
                        Add Department
                    </h1>

                    <DepartmentForm />

                </div>

            </div>

        </DashboardLayout>

    );

}