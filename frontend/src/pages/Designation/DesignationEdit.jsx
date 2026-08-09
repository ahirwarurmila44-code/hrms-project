import {
    useEffect,
} from "react";

import {
    useParams,
} from "react-router-dom";

import DashboardLayout
    from "../../layouts/DashboardLayout";

import DesignationForm
    from "../../components/Designation/DesignationForm";

import useDesignation
    from "../../hooks/useDesignation";


export default function DesignationEdit() {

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


    if (
        loading &&
        !designation
    ) {

        return (

            <DashboardLayout>

                <div className="p-6 text-center">
                    Loading designation...
                </div>

            </DashboardLayout>

        );

    }


    if (
        error &&
        !designation
    ) {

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


    return (

        <DashboardLayout>

            <div className="p-6">

                <div className="bg-white rounded-lg shadow p-6">

                    <h1 className="text-2xl font-bold mb-6">
                        Edit Designation
                    </h1>

                    {designation && (

                        <DesignationForm
                            designation={
                                designation
                            }
                            isEdit={true}
                        />

                    )}

                </div>

            </div>

        </DashboardLayout>

    );
}