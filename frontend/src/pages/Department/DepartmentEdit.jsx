import {
    useEffect
} from "react";

import {
    useParams
} from "react-router-dom";

import DashboardLayout
    from "../../layouts/DashboardLayout";

import DepartmentForm
    from "../../components/Department/DepartmentForm";

import useDepartment
    from "../../hooks/useDepartment";


export default function DepartmentEdit() {

    const {
        id
    } = useParams();


    const {
        department,
        loading,
        error,
        fetchDepartment,
    } = useDepartment();


    useEffect(() => {

        if (id) {

            fetchDepartment(id);

        }

    }, [
        id,
        fetchDepartment,
    ]);


    if (loading && !department) {

        return (

            <DashboardLayout>

                <div className="p-6 text-center">

                    Loading department...

                </div>

            </DashboardLayout>

        );

    }


    if (error && !department) {

        return (

            <DashboardLayout>

                <div className="p-6">

                    <div className="bg-red-100 text-red-700 p-4 rounded">

                        {error}

                    </div>

                </div>

            </DashboardLayout>

        );

    }


    return (

        <DashboardLayout>

            <div className="p-6">

                <div className="bg-white rounded-lg shadow p-6">

                    <h1 className="text-2xl font-bold mb-6">

                        Edit Department

                    </h1>


                    {department && (

                        <DepartmentForm
                            department={department}
                            isEdit={true}
                        />

                    )}

                </div>

            </div>

        </DashboardLayout>

    );

}