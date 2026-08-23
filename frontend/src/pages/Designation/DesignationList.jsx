import {
    useEffect,
    useState,
} from "react";

import {
    useNavigate,
} from "react-router-dom";

import DashboardLayout
    from "../../layouts/DashboardLayout";

import useDesignations
    from "../../hooks/useDesignations";

import useDesignation
    from "../../hooks/useDesignation";

import departmentService
    from "../../services/departmentService";

import DesignationFilters
    from "../../components/Designation/DesignationFilters";

import DesignationTable
    from "../../components/Designation/DesignationTable";


export default function DesignationList() {

    const navigate = useNavigate();

    const {
        designations,
        pagination,
        loading,
        error,
        fetchDesignations,
    } = useDesignations();

    const {
        toggleStatus,
        deleteDesignation,
    } = useDesignation();


    const [departments, setDepartments] =
        useState([]);

    const [search, setSearch] =
        useState("");

    const [departmentId, setDepartmentId] =
        useState("");

    const [status, setStatus] =
        useState("");

    const [sort, setSort] =
        useState("id");

    const [direction, setDirection] =
        useState("desc");

    const [page, setPage] =
        useState(1);

    const [perPage, setPerPage] =
        useState(10);


    /*
    |--------------------------------------------------------------------------
    | Load Departments
    |--------------------------------------------------------------------------
    */

    useEffect(() => {

        const loadDepartments = async () => {

            try {

                const response =
                    await departmentService
                        .getDepartmentDropdown();

                const data =
                    response.data?.data ??
                    response.data ??
                    [];

                setDepartments(data);

            } catch (error) {

                console.error(
                    "Department dropdown error:",
                    error
                );

            }

        };

        loadDepartments();

    }, []);


    /*
    |--------------------------------------------------------------------------
    | Load Designations
    |--------------------------------------------------------------------------
    */

    const loadDesignations = () => {

        fetchDesignations({

            page,

            per_page: perPage,

            search,

            department_id:
                departmentId,

            status,

            sort,

            direction,

        }).catch(() => {});

    };


    useEffect(() => {

        loadDesignations();

    }, [
        page,
        perPage,
        sort,
        direction,
    ]);


    /*
    |--------------------------------------------------------------------------
    | Search
    |--------------------------------------------------------------------------
    */

    const handleSearch = () => {

        setPage(1);

        fetchDesignations({

            page: 1,

            per_page: perPage,

            search,

            department_id:
                departmentId,

            status,

            sort,

            direction,

        }).catch(() => {});

    };


    /*
    |--------------------------------------------------------------------------
    | Reset
    |--------------------------------------------------------------------------
    */

    const handleReset = () => {

        setSearch("");

        setDepartmentId("");

        setStatus("");

        setPage(1);

        fetchDesignations({

            page: 1,

            per_page: perPage,

            search: "",

            department_id: "",

            status: "",

            sort,

            direction,

        }).catch(() => {});

    };


    /*
    |--------------------------------------------------------------------------
    | Sort
    |--------------------------------------------------------------------------
    */

    const handleSort = (column) => {

        if (sort === column) {

            setDirection(
                direction === "asc"
                    ? "desc"
                    : "asc"
            );

        } else {

            setSort(column);

            setDirection("asc");

        }

        setPage(1);
    };


    /*
    |--------------------------------------------------------------------------
    | Status
    |--------------------------------------------------------------------------
    */

    const handleStatusToggle = async (
        designation
    ) => {

        const action =
            designation.status
                ? "deactivate"
                : "activate";

        const confirmed =
            window.confirm(
                `Are you sure you want to ${action} this designation?`
            );

        if (!confirmed) {
            return;
        }

        try {

            await toggleStatus(
                designation.id
            );

            loadDesignations();

        } catch (error) {

            console.error(
                "Toggle status error:",
                error
            );

        }

    };


    /*
    |--------------------------------------------------------------------------
    | Delete
    |--------------------------------------------------------------------------
    */

    const handleDelete = async (
        designation
    ) => {

        const confirmed =
            window.confirm(
                `Are you sure you want to delete "${designation.name}"?`
            );

        if (!confirmed) {
            return;
        }

        try {

            await deleteDesignation(
                designation.id
            );

            loadDesignations();

        } catch (error) {

            console.error(
                "Delete designation error:",
                error
            );

        }

    };


    /*
    |--------------------------------------------------------------------------
    | Pagination
    |--------------------------------------------------------------------------
    */

    const goToPage = (newPage) => {

        if (
            newPage < 1 ||
            newPage > pagination.last_page
        ) {
            return;
        }

        setPage(newPage);

    };


    return (

        <DashboardLayout>

            <div className="p-6">

                {/* Header */}

                <div className="flex justify-between items-center mb-6">

                    <div>

                        <h1 className="text-2xl font-bold">
                            Designations
                        </h1>

                        <p className="text-gray-500">
                            Manage employee designations
                        </p>

                    </div>

                    <button
                        onClick={() =>
                            navigate(
                                "/designations/create"
                            )
                        }
                        className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
                    >
                        + Add Designation
                    </button>

                </div>


                {/* Filters */}

                <DesignationFilters
                    search={search}
                    setSearch={setSearch}
                    departmentId={departmentId}
                    setDepartmentId={
                        setDepartmentId
                    }
                    status={status}
                    setStatus={setStatus}
                    departments={departments}
                    onSearch={handleSearch}
                    onReset={handleReset}
                />


                {/* Error */}

                {error && (

                    <div className="bg-red-100 text-red-700 p-4 rounded-lg mb-4">
                        {error}
                    </div>

                )}


                {/* Table */}

                <DesignationTable
                    designations={designations}
                    loading={loading}
                    onView={(id) =>
                        navigate(
                            `/designations/${id}`
                        )
                    }
                    onEdit={(id) =>
                        navigate(
                            `/designations/${id}/edit`
                        )
                    }
                    onDelete={
                        handleDelete
                    }
                    onStatusToggle={
                        handleStatusToggle
                    }
                    onSort={handleSort}
                />


                {/* Pagination */}

                <div className="bg-white p-4 rounded-lg shadow mt-4 flex flex-col md:flex-row justify-between items-center gap-4">

                    <div className="text-sm text-gray-600">

                        Showing{" "}
                        {pagination.from ?? 0}
                        {" "}to{" "}
                        {pagination.to ?? 0}
                        {" "}of{" "}
                        {pagination.total ?? 0}

                    </div>


                    <div className="flex items-center gap-2">

                        <button
                            disabled={
                                page <= 1
                            }
                            onClick={() =>
                                goToPage(
                                    page - 1
                                )
                            }
                            className="px-3 py-1 border rounded disabled:opacity-50"
                        >
                            Previous
                        </button>

                        <span className="px-3">
                            Page {page} of{" "}
                            {pagination.last_page}
                        </span>

                        <button
                            disabled={
                                page >=
                                pagination.last_page
                            }
                            onClick={() =>
                                goToPage(
                                    page + 1
                                )
                            }
                            className="px-3 py-1 border rounded disabled:opacity-50"
                        >
                            Next
                        </button>

                    </div>


                    <select
                        value={perPage}
                        onChange={(e) => {

                            setPerPage(
                                Number(
                                    e.target.value
                                )
                            );

                            setPage(1);

                        }}
                        className="border rounded px-3 py-1"
                    >

                        <option value="10">
                            10
                        </option>

                        <option value="25">
                            25
                        </option>

                        <option value="50">
                            50
                        </option>

                    </select>

                </div>

            </div>

        </DashboardLayout>

    );
}