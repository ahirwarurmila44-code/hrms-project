import { useCallback, useState } from "react";
import departmentService from "../services/departmentService";

export default function useDepartment() {

    const [department, setDepartment] = useState(null);

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState(null);

    /**
     * Fetch single department
     */
    const fetchDepartment = useCallback(
        async (id) => {

            try {

                setLoading(true);
                setError(null);

                const response =
                    await departmentService.getDepartment(id);

                const departmentData =
                    response.data.data;

                setDepartment(
                    departmentData
                );

                return departmentData;

            } catch (err) {

                console.error(
                    "Fetch department error:",
                    err
                );

                setError(
                    err.response?.data?.message ||
                    "Unable to fetch department."
                );

                throw err;

            } finally {

                setLoading(false);

            }

        },
        []
    );

    /**
     * Create department
     */
    const createDepartment = async (data) => {

        try {

            setLoading(true);
            setError(null);

            const response =
                await departmentService.createDepartment(
                    data
                );

            return response.data;

        } catch (err) {

            console.error(
                "Create department error:",
                err
            );

            setError(
                err.response?.data?.message ||
                "Unable to create department."
            );

            throw err;

        } finally {

            setLoading(false);

        }

    };

    /**
     * Update department
     */
    const updateDepartment = async (
        id,
        data
    ) => {

        try {

            setLoading(true);
            setError(null);

            const response =
                await departmentService.updateDepartment(
                    id,
                    data
                );

            return response.data;

        } catch (err) {

            console.error(
                "Update department error:",
                err
            );

            setError(
                err.response?.data?.message ||
                "Unable to update department."
            );

            throw err;

        } finally {

            setLoading(false);

        }

    };

    /**
     * Delete department
     */
    const deleteDepartment = async (id) => {

        try {

            setLoading(true);
            setError(null);

            const response =
                await departmentService.deleteDepartment(
                    id
                );

            return response.data;

        } catch (err) {

            console.error(
                "Delete department error:",
                err
            );

            setError(
                err.response?.data?.message ||
                "Unable to delete department."
            );

            throw err;

        } finally {

            setLoading(false);

        }

    };

    return {
        department,
        loading,
        error,
        fetchDepartment,
        createDepartment,
        updateDepartment,
        deleteDepartment,
    };
}