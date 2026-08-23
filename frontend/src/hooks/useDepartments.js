import {
    useCallback,
    useState,
} from "react";

import departmentService
    from "../services/departmentService";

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


    const fetchDepartments = useCallback(
        async (params = {}) => {

            setLoading(true);
            setError(null);

            try {

                const response =
                    await departmentService.getDepartments(
                        params
                    );

                console.log(
                    "Department API response:",
                    response.data
                );

                const data =
                    response.data?.data ?? [];

                const meta =
                    response.data?.meta ?? {};

                setDepartments(data);

                setPagination({
                    current_page:
                        meta.current_page ?? 1,

                    last_page:
                        meta.last_page ?? 1,

                    per_page:
                        meta.per_page ?? 10,

                    total:
                        meta.total ?? 0,

                    from:
                        meta.from ?? 0,

                    to:
                        meta.to ?? 0,
                });

                return response;

            } catch (error) {

                console.error(
                    "Fetch departments error:",
                    error
                );

                setError(
                    error.response?.data?.message ||
                    "Unable to fetch departments."
                );

                throw error;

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