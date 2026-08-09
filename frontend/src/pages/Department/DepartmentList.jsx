import {
    useCallback,
    useEffect,
    useState,
} from "react";

import {
    FaEye,
    FaEdit,
    FaTrash,
    FaPlus,
    FaSyncAlt,
} from "react-icons/fa";

import { useNavigate } from "react-router-dom";

import DashboardLayout from "../../layouts/DashboardLayout";

import useDepartments from "../../hooks/useDepartments";
import useDepartment from "../../hooks/useDepartment";

export default function DepartmentList() {

    const navigate = useNavigate();

    /*
    |--------------------------------------------------------------------------
    | Departments Hook
    |--------------------------------------------------------------------------
    */

    const {
        departments,
        pagination,
        loading,
        error,
        fetchDepartments,
    } = useDepartments();

    /*
    |--------------------------------------------------------------------------
    | Department Hook
    |--------------------------------------------------------------------------
    */

    // const {
    //     deleteDepartment,
    // } = useDepartment();

    const {
        deleteDepartment,
        toggleStatus,
    } = useDepartment();

    /*
    |--------------------------------------------------------------------------
    | Filters
    |--------------------------------------------------------------------------
    */

    const [search, setSearch] = useState("");

    const [sort, setSort] = useState("name");

    const [direction, setDirection] = useState("asc");

    const [page, setPage] = useState(1);

    const [perPage, setPerPage] = useState(10);

    /*
    |--------------------------------------------------------------------------
    | Load Departments
    |--------------------------------------------------------------------------
    */

    const loadDepartments = useCallback(() => {

        fetchDepartments({
            page,
            per_page: perPage,
            search,
            sort,
            direction,
        });

    }, [
        page,
        perPage,
        search,
        sort,
        direction,
        fetchDepartments,
    ]);

    /*
    |--------------------------------------------------------------------------
    | Initial / Filter Load
    |--------------------------------------------------------------------------
    */

    useEffect(() => {

        loadDepartments();

    }, [loadDepartments]);

    /*
    |--------------------------------------------------------------------------
    | Search
    |--------------------------------------------------------------------------
    */

    const handleSearch = (event) => {

        setSearch(event.target.value);

        setPage(1);

    };

    /*
    |--------------------------------------------------------------------------
    | Sorting
    |--------------------------------------------------------------------------
    */

    const handleSort = (column) => {

        if (sort === column) {

            setDirection((previous) =>
                previous === "asc"
                    ? "desc"
                    : "asc"
            );

        } else {

            setSort(column);

            setDirection("asc");

        }

        setPage(1);

    };

    const isActive = (status) => {
        return Number(status) === 1;
    };

    /**
     * Toggle department status
     */
    const handleStatusToggle = async (department) => {

        const currentlyActive =
            String(department.status) === "1";

        const newStatus = currentlyActive
            ? "inactive"
            : "active";

        const confirmed = window.confirm(
            `Are you sure you want to ${newStatus} this department?`
        );

        if (!confirmed) {
            return;
        }

        try {

            await toggleStatus(department.id);

            alert(
                currentlyActive
                    ? "Department deactivated successfully."
                    : "Department activated successfully."
            );

            await loadDepartments();

        } catch (error) {

            console.error(
                "Toggle status error:",
                error
            );

            alert(
                error.response?.data?.message ||
                "Unable to update department status."
            );

        }
    };

    /*
    |--------------------------------------------------------------------------
    | Delete
    |--------------------------------------------------------------------------
    */

    const handleDelete = async (id) => {

        const confirmed = window.confirm(
            "Are you sure you want to delete this department?"
        );

        if (!confirmed) {
            return;
        }

        try {

            await deleteDepartment(id);

            alert(
                "Department deleted successfully."
            );

            /*
             * Reload current page
             */
            loadDepartments();

        } catch (error) {

            console.error(
                "Delete department error:",
                error
            );

            alert(
                error.response?.data?.message ||
                "Unable to delete department."
            );

        }

    };

    /*
    |--------------------------------------------------------------------------
    | Refresh
    |--------------------------------------------------------------------------
    */

    const handleRefresh = () => {

        loadDepartments();

    };

    /*
    |--------------------------------------------------------------------------
    | Status Label
    |--------------------------------------------------------------------------
    */

    const getStatusLabel = (status) => {

        return String(status) === "1"
            ? "Active"
            : "Inactive";

    };

    /*
    |--------------------------------------------------------------------------
    | Render
    |--------------------------------------------------------------------------
    */

    return (

        <DashboardLayout>

            <div className="p-6">

                {/* ============================================================
                    Header
                ============================================================ */}

                <div className="flex flex-col md:flex-row justify-between gap-4 mb-6">

                    <div>

                        <h4 className="text-2xl font-bold">
                            Departments
                        </h4>
{/* 
                        <p className="text-gray-500">
                            Manage departments
                        </p> */}

                    </div>

                    <button
                        type="button"
                        onClick={() =>
                            navigate(
                                "/departments/create"
                            )
                        }
                        className="flex items-center gap-2 px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                    >

                        <FaPlus />

                        Add Department

                    </button>

                </div>


                {/* ============================================================
                    Toolbar
                ============================================================ */}

                <div className="bg-white rounded-lg shadow p-4 mb-4">

                    <div className="flex flex-col md:flex-row gap-3 justify-between">

                        {/* Search */}

                        <input
                            type="text"
                            value={search}
                            onChange={handleSearch}
                            placeholder="Search departments..."
                            className="w-full md:w-96 border rounded-lg px-4 py-2"
                        />


                        {/* Controls */}

                        <div className="flex gap-2">

                            <select
                                value={perPage}
                                onChange={(event) => {

                                    setPerPage(
                                        Number(
                                            event.target.value
                                        )
                                    );

                                    setPage(1);

                                }}
                                className="border rounded-lg px-3 py-2"
                            >

                                <option value={10}>
                                    10
                                </option>

                                <option value={20}>
                                    20
                                </option>

                                <option value={50}>
                                    50
                                </option>

                            </select>


                            <button
                                type="button"
                                onClick={handleRefresh}
                                disabled={loading}
                                className="px-4 py-2 border rounded-lg flex items-center gap-2 disabled:opacity-50"
                            >

                                <FaSyncAlt />

                                Refresh

                            </button>

                        </div>

                    </div>

                </div>


                {/* ============================================================
                    Error
                ============================================================ */}

                {error && (

                    <div className="bg-red-100 text-red-700 p-4 rounded-lg mb-4">

                        {error}

                    </div>

                )}


                {/* ============================================================
                    Table
                ============================================================ */}

                <div className="bg-white rounded-lg shadow overflow-hidden">

                    {loading ? (

                        <div className="p-10 text-center">

                            Loading departments...

                        </div>

                    ) : (

                        <div className="overflow-x-auto">

                            <table className="w-full">

                                <thead>

                                    <tr className="bg-gray-100 border-b">

                                        {/* <th className="p-3 text-left">
                                            ID
                                        </th> */}

                                        <th
                                            className="p-3 text-left cursor-pointer"
                                            onClick={() =>
                                                handleSort("name")
                                            }
                                        >

                                            Name

                                            {sort === "name" && (

                                                <span className="ml-2">

                                                    {direction === "asc"
                                                        ? "↑"
                                                        : "↓"
                                                    }

                                                </span>

                                            )}

                                        </th>

                                        {/* <th className="p-3 text-left">
                                            Description
                                        </th> */}

                                        <th
                                            className="p-3 text-left cursor-pointer"
                                            onClick={() =>
                                                handleSort("status")
                                            }
                                        >

                                            Status

                                            {sort === "status" && (

                                                <span className="ml-2">

                                                    {direction === "asc"
                                                        ? "↑"
                                                        : "↓"
                                                    }

                                                </span>

                                            )}

                                        </th>

                                        <th className="p-3 text-center">
                                            Actions
                                        </th>

                                    </tr>

                                </thead>


                                <tbody>

                                    {departments.length === 0 ? (

                                        <tr>

                                            <td
                                                colSpan={5}
                                                className="p-10 text-center text-gray-500"
                                            >

                                                No departments found.

                                            </td>

                                        </tr>

                                    ) : (

                                        departments.map(
                                            (department) => (

                                                <tr
                                                    key={
                                                        department.id
                                                    }
                                                    className="border-b hover:bg-gray-50"
                                                >

                                                    {/* ID */}

                                                    {/* <td className="p-3">

                                                        {
                                                            department.id
                                                        }

                                                    </td> */}


                                                    {/* Name */}

                                                    <td className="p-3 font-medium">

                                                        {
                                                            department.name
                                                        }

                                                    </td>


                                                    {/* Description */}

                                                    {/* <td className="p-3">

                                                        {
                                                            department.description ||
                                                            "-"
                                                        } */}

                                                    <td className="p-3">

                                                        <div className="flex items-center gap-3">

                                                            {/* Status badge */}

                                                            <span
                                                                className={`px-3 py-1 rounded-full text-sm font-medium ${
                                                                     isActive(department.status)
                                                                        ? "bg-green-100 text-green-700"
                                                                        : "bg-red-100 text-red-700"
                                                                }`}
                                                            >
                                                                { isActive(department.status)
                                                                    ? "Active"
                                                                    : "Inactive"
                                                                }
                                                            </span>


                                                            {/* Toggle button */}

                                                            <button
                                                                type="button"
                                                                onClick={() =>
                                                                    handleStatusToggle(
                                                                        department
                                                                    )
                                                                }
                                                                disabled={loading}
                                                                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                                                                     isActive(department.status)
                                                                        ? "bg-green-500"
                                                                        : "bg-gray-300"
                                                                } ${
                                                                    loading
                                                                        ? "opacity-50 cursor-not-allowed"
                                                                        : "cursor-pointer"
                                                                }`}
                                                                title={
                                                                     isActive(department.status)
                                                                        ? "Deactivate"
                                                                        : "Activate"
                                                                }
                                                            >

                                                                <span
                                                                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                                                                        department.status === "1"
                                                                            ? "translate-x-6"
                                                                            : "translate-x-1"
                                                                    }`}
                                                                />

                                                            </button>

                                                        </div>

                                                    </td>


                                                    {/* Actions */}

                                                    <td className="p-3">

                                                        <div className="flex justify-center gap-2">

                                                            {/* View */}

                                                            <button
                                                                type="button"
                                                                onClick={() =>
                                                                    navigate(
                                                                        `/departments/${department.id}`
                                                                    )
                                                                }
                                                                className="p-2 bg-gray-100 rounded hover:bg-gray-200"
                                                                title="View"
                                                            >

                                                                <FaEye />

                                                            </button>


                                                            {/* Edit */}

                                                            <button
                                                                type="button"
                                                                onClick={() =>
                                                                    navigate(
                                                                        `/departments/${department.id}/edit`
                                                                    )
                                                                }
                                                                className="p-2 bg-blue-100 text-blue-600 rounded hover:bg-blue-200"
                                                                title="Edit"
                                                            >

                                                                <FaEdit />

                                                            </button>


                                                            {/* Delete */}

                                                            <button
                                                                type="button"
                                                                onClick={() =>
                                                                    handleDelete(
                                                                        department.id
                                                                    )
                                                                }
                                                                className="p-2 bg-red-100 text-red-600 rounded hover:bg-red-200"
                                                                title="Delete"
                                                            >

                                                                <FaTrash />

                                                            </button>

                                                        </div>

                                                    </td>

                                                </tr>

                                            )
                                        )

                                    )}

                                </tbody>

                            </table>

                        </div>

                    )}

                </div>


                {/* ============================================================
                    Pagination
                ============================================================ */}

                <div className="flex flex-col md:flex-row justify-between items-center gap-4 mt-4">

                    <div className="text-sm text-gray-500">

                        Showing{" "}

                        {pagination.from ?? 0}

                        {" "}to{" "}

                        {pagination.to ?? 0}

                        {" "}of{" "}

                        {pagination.total ?? 0}

                        {" "}departments

                    </div>


                    <div className="flex gap-2">

                        <button
                            type="button"
                            disabled={
                                page <= 1 ||
                                loading
                            }
                            onClick={() =>
                                setPage(
                                    (previous) =>
                                        previous - 1
                                )
                            }
                            className="px-4 py-2 border rounded-lg disabled:opacity-50"
                        >

                            Previous

                        </button>


                        <span className="px-4 py-2 border rounded-lg">

                            Page{" "}

                            {pagination.current_page ?? page}

                            {" "}of{" "}

                            {pagination.last_page ?? 1}

                        </span>


                        <button
                            type="button"
                            disabled={
                                loading ||
                                page >=
                                    (
                                        pagination.last_page ??
                                        1
                                    )
                            }
                            onClick={() =>
                                setPage(
                                    (previous) =>
                                        previous + 1
                                )
                            }
                            className="px-4 py-2 border rounded-lg disabled:opacity-50"
                        >

                            Next

                        </button>

                    </div>

                </div>

            </div>

        </DashboardLayout>

    );
}