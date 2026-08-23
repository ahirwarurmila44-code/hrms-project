import DashboardLayout
    from "../../layouts/DashboardLayout";

import DesignationForm
    from "../../components/Designation/DesignationForm";


export default function DesignationCreate() {

    return (

        <DashboardLayout>

            <div className="p-6">

                <div className="bg-white rounded-lg shadow p-6">

                    <h1 className="text-2xl font-bold mb-6">
                        Add Designation
                    </h1>

                    <DesignationForm />

                </div>

            </div>

        </DashboardLayout>

    );
}