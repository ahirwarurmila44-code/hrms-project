import {
    useEffect,
} from "react";

import {
    Link,
    useParams,
} from "react-router-dom";

import DashboardLayout
    from "../../layouts/DashboardLayout";

import useDesignation
    from "../../hooks/useDesignation";


export default function DesignationView() {

    const {
        id,
    } = useParams();


    const {
        designation,
        loading,
        error,
        fetchDesignation,
    } = useDesignation();


    useEffect(() => {

        if (id) {

            fetchDesignation(id)
                .catch(() => {});

        }

    }, [
        id,
        fetchDesignation,
    ]);


    if (loading) {

        return (

            <DashboardLayout>

                <div className="p-6 text-center">
                    Loading designation...
                </div>

            </DashboardLayout>

        );

    }


    if (error) {

        return (

            <DashboardLayout>

                <div className="p-6">

                    <div className="bg-red-100 text-red-700 p-4 rounded-lg">
                        {error}
                    </div>

                </div>

            </DashboardLayout>

        );

    }


    if (!designation) {
        return null;
    }


    return (

        <DashboardLayout>

            <div className="p-6">

                <div className="bg-white rounded-lg shadow">

                    <div className="p-6 border-b flex justify-between items-center">

                        <div>

                            <h1 className="text-2xl font-bold">
                                Designation Details
                            </h1>

                            <p className="text-gray-500">
                                View designation information
                            </p>

                        </div>

                        <div className="flex gap-2">

                            <Link
                                to={`/designations/${id}/edit`}
                                className="bg-blue-600 text-white px-4 py-2 rounded-lg"
                            >
                                Edit
                            </Link>

                            <Link
                                to="/designations"
                                className="bg-gray-200 px-4 py-2 rounded-lg"
                            >
                                Back
                            </Link>

                        </div>

                    </div>


                    <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">

                        <div>

                            <p className="text-sm text-gray-500">
                                Code
                            </p>

                            <p className="font-semibold">
                                {designation.code}
                            </p>

                        </div>


                        <div>

                            <p className="text-sm text-gray-500">
                                Designation
                            </p>

                            <p className="font-semibold">
                                {designation.name}
                            </p>

                        </div>


                        <div>

                            <p className="text-sm text-gray-500">
                                Department
                            </p>

                            <p className="font-semibold">
                                {designation.department?.name ??
                                    "-"}
                            </p>

                        </div>


                        <div>

                            <p className="text-sm text-gray-500">
                                Status
                            </p>

                            <span
                                className={
                                    designation.status
                                        ? "inline-block px-3 py-1 rounded-full text-xs bg-green-100 text-green-700"
                                        : "inline-block px-3 py-1 rounded-full text-xs bg-red-100 text-red-700"
                                }
                            >
                                {designation.status
                                    ? "Active"
                                    : "Inactive"}
                            </span>

                        </div>


                        <div className="md:col-span-2">

                            <p className="text-sm text-gray-500">
                                Description
                            </p>

                            <p className="mt-1">
                                {designation.description ||
                                    "No description available."}
                            </p>

                        </div>

                    </div>

                </div>

            </div>

        </DashboardLayout>

    );
}