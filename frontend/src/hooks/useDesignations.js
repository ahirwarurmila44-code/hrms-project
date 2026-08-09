import {
    useCallback,
    useState,
} from "react";

import designationService
    from "../services/designationService";

export default function useDesignations() {

    const [designations, setDesignations] =
        useState([]);

    const [pagination, setPagination] =
        useState({
            current_page: 1,
            last_page: 1,
            per_page: 10,
            total: 0,
            from: 0,
            to: 0,
        });

    const [loading, setLoading] =
        useState(false);

    const [error, setError] =
        useState(null);


    /*
    |--------------------------------------------------------------------------
    | Fetch Designations
    |--------------------------------------------------------------------------
    */

    const fetchDesignations =
        useCallback(
            async (params = {}) => {

                setLoading(true);
                setError(null);

                try {

                    const response =
                        await designationService
                            .getDesignations(params);

                    console.log(
                        "Designation API response:",
                        response.data
                    );

                    const data =
                        response.data?.data ?? [];

                    const meta =
                        response.data?.meta ?? {};

                    setDesignations(data);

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
                        "Fetch designations error:",
                        error
                    );

                    setError(
                        error.response?.data?.message ||
                        "Unable to fetch designations."
                    );

                    throw error;

                } finally {

                    setLoading(false);

                }

            },
            []
        );


    return {

        designations,

        pagination,

        loading,

        error,

        fetchDesignations,

    };
}