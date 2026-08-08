import { useCallback, useState } from "react";
import departmentService from "../services/departmentService";

export default function useDepartments() {

    const [departments, setDepartments] = useState([]);

    const [pagination, setPagination] = useState({
        current_page: 1,
        last_page: 1,
        per_page: 10,
        total: 0,
        from: 0,
        to: 0,
    });

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState(null);

    /**
     * Fetch departments
     */
    const fetchDepartments = useCallback(
        async (params = {}) => {

            try {

                setLoading(true);
                setError(null);

                const response =
                    await departmentService.getDepartments(
                        params
                    );

                const responseData =
                    response.data;

                setDepartments(
                    responseData.data || []
                );

                setPagination(
                    responseData.meta || {
                        current_page: 1,
                        last_page: 1,
                        per_page: 10,
                        total: 0,
                        from: 0,
                        to: 0,
                    }
                );

                return responseData;

            } catch (err) {

                console.error(
                    "Fetch departments error:",
                    err
                );

                setError(
                    err.response?.data?.message ||
                    "Unable to fetch departments."
                );

                throw err;

            } finally {

                setLoading(false);

            }

        },
        []
    );

    return {
        departments,
        pagination,
        loading,
        error,
        fetchDepartments,
    };
}