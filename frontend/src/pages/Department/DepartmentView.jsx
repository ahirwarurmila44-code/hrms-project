import {
    useEffect
} from "react";

import {
    useNavigate,
    useParams
} from "react-router-dom";

import DashboardLayout
    from "../../layouts/DashboardLayout";

import useDepartment
    from "../../hooks/useDepartment";


export default function DepartmentView() {

    const {
        id
    } = useParams();

    const navigate = useNavigate();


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


    if (loading) {

        return (

            <DashboardLayout>

                <div className="p-6 text-center">

                    Loading department...

                </div>

            </DashboardLayout>

        );

    }


    if (error) {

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


    if (!department) {

        return (

            <DashboardLayout>

                <div className="p-6">

                    Department not found.

                </div>

            </DashboardLayout>

        );

    }


    return (

        <DashboardLayout>

            <div className="p-6">

                <div className="flex justify-between items-center mb-6">

                    <div>

                        <h1 className="text-2xl font-bold">

                            Department Details

                        </h1>

                    </div>


                    <div className="flex gap-3">

                        <button
                            type="button"
                            onClick={() =>
                                navigate(
                                    `/departments/${department.id}/edit`
                                )
                            }
                            className="px-5 py-2 bg-blue-600 text-white rounded-lg"
                        >
                            Edit
                        </button>


                        <button
                            type="button"
                            onClick={() =>
                                navigate(
                                    "/departments"
                                )
                            }
                            className="px-5 py-2 border rounded-lg"
                        >
                            Back
                        </button>

                    </div>

                </div>


                <div className="bg-white rounded-lg shadow p-6">

                    <div className="grid md:grid-cols-2 gap-6">

                        {/* ID */}

                        <div>

                            <p className="text-sm text-gray-500">
                                ID
                            </p>

                            <p className="font-medium">
                                {department.id}
                            </p>

                        </div>


                        {/* Name */}

                        <div>

                            <p className="text-sm text-gray-500">
                                Department Name
                            </p>

                            <p className="font-medium">
                                {department.name}
                            </p>

                        </div>


                        {/* Status */}

                        <div>

                            <p className="text-sm text-gray-500">
                                Status
                            </p>

                            <span
                                className={`inline-block px-3 py-1 rounded-full text-sm ${
                                    department.status === "active"
                                        ? "bg-green-100 text-green-700"
                                        : "bg-red-100 text-red-700"
                                }`}
                            >
                                {department.status}
                            </span>

                        </div>


                        {/* Created */}

                        <div>

                            <p className="text-sm text-gray-500">
                                Created At
                            </p>

                            <p className="font-medium">
                                {department.created_at || "-"}
                            </p>

                        </div>


                        {/* Description */}

                        <div className="md:col-span-2">

                            <p className="text-sm text-gray-500">
                                Description
                            </p>

                            <p className="font-medium whitespace-pre-wrap">
                                {department.description || "-"}
                            </p>

                        </div>

                    </div>

                </div>

            </div>

        </DashboardLayout>

    );

}