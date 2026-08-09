import { useCallback, useState } from "react";

import departmentService from "../services/departmentService";

export default function useDepartment() {

    const [department, setDepartment] = useState(null);

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState(null);


    /*
    |--------------------------------------------------------------------------
    | Get Department
    |--------------------------------------------------------------------------
    */

    const fetchDepartment = useCallback(async (id) => {

        setLoading(true);
        setError(null);

        try {

            const response =
                await departmentService.getDepartment(id);

            const data =
                response.data?.data ??
                response.data;

            setDepartment(data);

            return data;

        } catch (error) {

            console.error(
                "Fetch department error:",
                error
            );

            setError(
                error.response?.data?.message ||
                "Unable to fetch department."
            );

            throw error;

        } finally {

            setLoading(false);

        }

    }, []);


    /*
    |--------------------------------------------------------------------------
    | Create Department
    |--------------------------------------------------------------------------
    */

    const createDepartment = useCallback(async (data) => {

        setLoading(true);
        setError(null);

        try {

            const response =
                await departmentService.createDepartment(data);

            return response;

        } catch (error) {

            console.error(
                "Create department error:",
                error
            );

            setError(
                error.response?.data?.message ||
                "Unable to create department."
            );

            throw error;

        } finally {

            setLoading(false);

        }

    }, []);


    /*
    |--------------------------------------------------------------------------
    | Update Department
    |--------------------------------------------------------------------------
    */

    const updateDepartment = useCallback(
        async (id, data) => {

            setLoading(true);
            setError(null);

            try {

                const response =
                    await departmentService.updateDepartment(
                        id,
                        data
                    );

                return response;

            } catch (error) {

                console.error(
                    "Update department error:",
                    error
                );

                setError(
                    error.response?.data?.message ||
                    "Unable to update department."
                );

                throw error;

            } finally {

                setLoading(false);

            }

        },
        []
    );


    /*
    |--------------------------------------------------------------------------
    | Delete Department
    |--------------------------------------------------------------------------
    */

    const deleteDepartment = useCallback(
        async (id) => {

            setLoading(true);
            setError(null);

            try {

                const response =
                    await departmentService.deleteDepartment(id);

                return response;

            } catch (error) {

                console.error(
                    "Delete department error:",
                    error
                );

                setError(
                    error.response?.data?.message ||
                    "Unable to delete department."
                );

                throw error;

            } finally {

                setLoading(false);

            }

        },
        []
    );


    /*
    |--------------------------------------------------------------------------
    | Toggle Status
    |--------------------------------------------------------------------------
    */

    const toggleStatus = useCallback(
        async (id) => {

            setLoading(true);
            setError(null);

            try {

                const response =
                    await departmentService.toggleStatus(id);

                return response;

            } catch (error) {

                console.error(
                    "Toggle department status error:",
                    error
                );

                setError(
                    error.response?.data?.message ||
                    "Unable to update department status."
                );

                throw error;

            } finally {

                setLoading(false);

            }

        },
        []
    );


    /*
    |--------------------------------------------------------------------------
    | Return
    |--------------------------------------------------------------------------
    */

    return {

        department,

        loading,

        error,

        fetchDepartment,

        createDepartment,

        updateDepartment,

        deleteDepartment,

        toggleStatus,

    };

}