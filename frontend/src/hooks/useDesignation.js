import {
    useCallback,
    useState,
} from "react";

import designationService
    from "../services/designationService";

export default function useDesignation() {

    const [designation, setDesignation] =
        useState(null);

    const [loading, setLoading] =
        useState(false);

    const [error, setError] =
        useState(null);


    /*
    |--------------------------------------------------------------------------
    | Get Designation
    |--------------------------------------------------------------------------
    */

    const fetchDesignation =
        useCallback(
            async (id) => {

                setLoading(true);
                setError(null);

                try {

                    const response =
                        await designationService
                            .getDesignation(id);

                    const data =
                        response.data?.data ??
                        response.data;

                    setDesignation(data);

                    return data;

                } catch (error) {

                    console.error(
                        "Fetch designation error:",
                        error
                    );

                    setError(
                        error.response?.data?.message ||
                        "Unable to fetch designation."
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
    | Create
    |--------------------------------------------------------------------------
    */

    const createDesignation =
        useCallback(
            async (data) => {

                setLoading(true);
                setError(null);

                try {

                    return await designationService
                        .createDesignation(data);

                } catch (error) {

                    console.error(
                        "Create designation error:",
                        error
                    );

                    setError(
                        error.response?.data?.message ||
                        "Unable to create designation."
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
    | Update
    |--------------------------------------------------------------------------
    */

    const updateDesignation =
        useCallback(
            async (id, data) => {

                setLoading(true);
                setError(null);

                try {

                    return await designationService
                        .updateDesignation(
                            id,
                            data
                        );

                } catch (error) {

                    console.error(
                        "Update designation error:",
                        error
                    );

                    setError(
                        error.response?.data?.message ||
                        "Unable to update designation."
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

    const toggleStatus =
        useCallback(
            async (id) => {

                setLoading(true);
                setError(null);

                try {

                    return await designationService
                        .toggleStatus(id);

                } catch (error) {

                    console.error(
                        "Toggle designation status error:",
                        error
                    );

                    setError(
                        error.response?.data?.message ||
                        "Unable to update designation status."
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
    | Delete
    |--------------------------------------------------------------------------
    */

    const deleteDesignation =
        useCallback(
            async (id) => {

                setLoading(true);
                setError(null);

                try {

                    return await designationService
                        .deleteDesignation(id);

                } catch (error) {

                    console.error(
                        "Delete designation error:",
                        error
                    );

                    setError(
                        error.response?.data?.message ||
                        "Unable to delete designation."
                    );

                    throw error;

                } finally {

                    setLoading(false);

                }

            },
            []
        );


    return {

        designation,

        loading,

        error,

        fetchDesignation,

        createDesignation,

        updateDesignation,

        toggleStatus,

        deleteDesignation,

    };
}