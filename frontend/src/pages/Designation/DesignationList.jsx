import {
    useEffect,
    useState,
} from "react";

import {
    useNavigate,
} from "react-router-dom";

import {
    Plus,
    Pencil,
    Eye,
    Trash2,
} from "lucide-react";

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

import DataTable
    from "../../components/Commonn/Table";


const DesignationList = () => {

    const navigate = useNavigate();


    /*
    |--------------------------------------------------------------------------
    | Designations
    |--------------------------------------------------------------------------
    */

    const {
        designations,
        pagination,
        loading,
        error,
        fetchDesignations,
    } = useDesignations();


    /*
    |--------------------------------------------------------------------------
    | Designation Actions
    |--------------------------------------------------------------------------
    */

    const {
        toggleStatus,
        deleteDesignation,
    } = useDesignation();


    /*
    |--------------------------------------------------------------------------
    | Departments
    |--------------------------------------------------------------------------
    */

    const [departments, setDepartments] =
        useState([]);


    /*
    |--------------------------------------------------------------------------
    | Filters
    |--------------------------------------------------------------------------
    */

    const [search, setSearch] =
        useState("");

    const [departmentId, setDepartmentId] =
        useState("");

    const [status, setStatus] =
        useState("");


    /*
    |--------------------------------------------------------------------------
    | Sorting
    |--------------------------------------------------------------------------
    */

    const [sort, setSort] =
        useState("id");

    const [direction, setDirection] =
        useState("desc");


    /*
    |--------------------------------------------------------------------------
    | Pagination
    |--------------------------------------------------------------------------
    */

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

    const loadDesignations = (
        requestedPage = page,
        requestedSearch = search,
        requestedDepartmentId = departmentId,
        requestedStatus = status,
        requestedSort = sort,
        requestedDirection = direction,
        requestedPerPage = perPage
    ) => {

        return fetchDesignations({

            page: requestedPage,

            per_page: requestedPerPage,

            search: requestedSearch,

            department_id:
                requestedDepartmentId,

            status:
                requestedStatus,

            sort:
                requestedSort,

            direction:
                requestedDirection,

        }).catch(() => {});

    };


    /*
    |--------------------------------------------------------------------------
    | Initial / Pagination / Sorting Load
    |--------------------------------------------------------------------------
    */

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

        loadDesignations(
            1,
            search,
            departmentId,
            status,
            sort,
            direction,
            perPage
        );

    };


    /*
    |--------------------------------------------------------------------------
    | Reset Filters
    |--------------------------------------------------------------------------
    */

    const handleReset = () => {

        const resetSearch = "";
        const resetDepartmentId = "";
        const resetStatus = "";

        setSearch(resetSearch);
        setDepartmentId(resetDepartmentId);
        setStatus(resetStatus);
        setPage(1);

        loadDesignations(
            1,
            resetSearch,
            resetDepartmentId,
            resetStatus,
            sort,
            direction,
            perPage
        );

    };


    /*
    |--------------------------------------------------------------------------
    | Sorting
    |--------------------------------------------------------------------------
    */

    const handleSort = (column) => {

        let newDirection = "asc";

        if (sort === column) {

            newDirection =
                direction === "asc"
                    ? "desc"
                    : "asc";

        }

        setSort(column);
        setDirection(newDirection);
        setPage(1);

    };


    /*
    |--------------------------------------------------------------------------
    | Status Toggle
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

            await loadDesignations();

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

            await loadDesignations();

        } catch (error) {

            console.error(
                "Delete designation error:",
                error
            );

        }

    };


    /*
    |--------------------------------------------------------------------------
    | Table Columns
    |--------------------------------------------------------------------------
    */

    const columns = [

        {
            key: "id",

            label: "#",

            sortable: true,

            render: (
                designation,
                index
            ) => {

                const currentPage =
                    pagination?.current_page ??
                    page;

                const currentPerPage =
                    pagination?.per_page ??
                    perPage;

                return (
                    <span className="text-gray-500">
                        {(currentPage - 1) *
                            currentPerPage +
                            index +
                            1}
                    </span>
                );

            },

        },


        {
            key: "name",

            label: "Designation",

            sortable: true,

            render: (
                designation
            ) => (

                <div>

                    <p className="font-medium text-gray-800">
                        {designation.name}
                    </p>

                    {designation.description && (

                        <p className="mt-1 max-w-md truncate text-xs text-gray-500">
                            {designation.description}
                        </p>

                    )}

                </div>

            ),

        },


        {
            key: "department.name",

            label: "Department",

            sortable: false,

            render: (
                designation
            ) => (

                <span className="text-sm text-gray-600">
                    {designation.department?.name ??
                        "N/A"}
                </span>

            ),

        },


        {
            key: "status",

            label: "Status",

            sortable: true,

            render: (
                designation
            ) => {

                const isActive =
                    Boolean(
                        designation.status
                    );


                return (

                    <button
                        type="button"
                        onClick={() =>
                            handleStatusToggle(
                                designation
                            )
                        }
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition ${
                            isActive
                                ? "bg-green-600"
                                : "bg-gray-300"
                        }`}
                        title={
                            isActive
                                ? "Deactivate"
                                : "Activate"
                        }
                    >

                        <span
                            className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition ${
                                isActive
                                    ? "translate-x-6"
                                    : "translate-x-1"
                            }`}
                        />

                    </button>

                );

            },

        },


        {
            key: "actions",

            label: "Actions",

            sortable: false,

            render: (
                designation
            ) => (

                <div className="flex items-center gap-2">

                    {/* View */}

                    <button
                        type="button"
                        onClick={() =>
                            navigate(
                                `/designations/${designation.id}`
                            )
                        }
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-gray-200 text-gray-600 transition hover:bg-gray-50 hover:text-gray-900"
                        title="View"
                    >

                        <Eye size={16} />

                    </button>


                    {/* Edit */}

                    <button
                        type="button"
                        onClick={() =>
                            navigate(
                                `/designations/${designation.id}/edit`
                            )
                        }
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-gray-200 text-blue-600 transition hover:bg-blue-50"
                        title="Edit"
                    >

                        <Pencil size={16} />

                    </button>


                    {/* Delete */}

                    <button
                        type="button"
                        onClick={() =>
                            handleDelete(
                                designation
                            )
                        }
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-gray-200 text-red-600 transition hover:bg-red-50"
                        title="Delete"
                    >

                        <Trash2 size={16} />

                    </button>

                </div>

            ),

        },

    ];


    /*
    |--------------------------------------------------------------------------
    | Render
    |--------------------------------------------------------------------------
    */

    return (

        <DashboardLayout>

            <div className="p-6">

                {/* Header */}

                <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

                    <div>

                        <h1 className="text-2xl font-bold text-gray-800">
                            Designations
                        </h1>

                        <p className="mt-1 text-sm text-gray-500">
                            Manage employee designations
                        </p>

                    </div>


                    <button
                        type="button"
                        onClick={() =>
                            navigate(
                                "/designations/create"
                            )
                        }
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
                    >

                        <Plus size={18} />

                        Add Designation

                    </button>

                </div>


                {/* Filters */}

                <DesignationFilters

                    search={search}

                    setSearch={setSearch}

                    departmentId={
                        departmentId
                    }

                    setDepartmentId={
                        setDepartmentId
                    }

                    status={status}

                    setStatus={setStatus}

                    departments={
                        departments
                    }

                    onSearch={
                        handleSearch
                    }

                    onReset={
                        handleReset
                    }

                />


                {/* Error */}

                {error && (

                    <div className="mb-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">

                        {error}

                    </div>

                )}


                {/* Data Table */}

                <DataTable

                    data={designations}

                    columns={columns}

                    rowKey="id"

                    loading={loading}

                    error={null}

                    searchable={false}

                    sortable={true}

                    sort={sort}

                    direction={direction}

                    onSort={handleSort}

                    pagination={pagination}

                    page={page}

                    perPage={perPage}

                    onPageChange={setPage}

                    onPerPageChange={(value) => {

                        setPerPage(
                            Number(value)
                        );

                        setPage(1);

                    }}

                    perPageOptions={[
                        10,
                        25,
                        50,
                    ]}

                    refreshable={true}

                    onRefresh={() =>
                        loadDesignations()
                    }

                    emptyMessage={
                        "No designations found."
                    }

                    title="Designation List"

                    description="Manage employee designations, departments and status."

                    headerActions={null}

                />

            </div>

        </DashboardLayout>

    );

};


export default DesignationList;
