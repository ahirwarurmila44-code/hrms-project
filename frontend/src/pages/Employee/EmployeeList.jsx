import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    Plus,
    Eye,
    Pencil,
    Trash2,
} from "lucide-react";

import DashboardLayout
    from "../../layouts/DashboardLayout";

import DataTable
    from "../../components/Commonn/Table";

import EmployeeFilters
    from "../../components/Employee/EmployeeFilters";

import useEmployees
    from "../../hooks/useEmployees";

import employeeService
    from "../../services/employeeService";


const EmployeeList = () => {

    const navigate = useNavigate();


    /*
    |--------------------------------------------------------------------------
    | Query Parameters
    |--------------------------------------------------------------------------
    */

    const [params, setParams] = useState({

        page: 1,

        search: "",

        department: "",

        status: "",

        sort: "employee_code",

        direction: "asc",

        per_page: 10,

    });


    /*
    |--------------------------------------------------------------------------
    | Employees
    |--------------------------------------------------------------------------
    */

    const {
        employees = [],
        pagination = {},
        loading,
        error,
        fetchEmployees,
    } = useEmployees(params);


    /*
    |--------------------------------------------------------------------------
    | Update Params
    |--------------------------------------------------------------------------
    |
    | Centralized helper prevents repetitive setParams code.
    |
    */

    const updateParams = (
        updates
    ) => {

        setParams((prev) => ({

            ...prev,

            ...updates,

        }));

    };


    /*
    |--------------------------------------------------------------------------
    | Status Helper
    |--------------------------------------------------------------------------
    */

    const isEmployeeActive = (
        employee
    ) => {

        return (
            employee?.status === "active" ||
            employee?.status === 1 ||
            employee?.status === true
        );

    };


    /*
    |--------------------------------------------------------------------------
    | Status Toggle
    |--------------------------------------------------------------------------
    */

    const handleStatusToggle = async (
        employee
    ) => {

        if (!employee?.id) {
            return;
        }


        const isActive =
            isEmployeeActive(employee);


        const action =
            isActive
                ? "deactivate"
                : "activate";


        const employeeName =
            [
                employee.first_name,
                employee.last_name,
            ]
                .filter(Boolean)
                .join(" ") ||
            "this employee";


        const confirmed =
            window.confirm(
                `Are you sure you want to ${action} ${employeeName}?`
            );


        if (!confirmed) {
            return;
        }


        try {

            await employeeService
                .toggleEmployeeStatus(
                    employee.id
                );


            await fetchEmployees();

        } catch (error) {

            console.error(
                "Employee status toggle error:",
                error
            );


            alert(
                error.response?.data?.message ||
                "Unable to update employee status."
            );

        }

    };


    /*
    |--------------------------------------------------------------------------
    | Delete Employee
    |--------------------------------------------------------------------------
    */

    const handleDelete = async (
        employee
    ) => {

        if (!employee?.id) {
            return;
        }


        const employeeName =
            [
                employee.first_name,
                employee.last_name,
            ]
                .filter(Boolean)
                .join(" ") ||
            "this employee";


        const confirmed =
            window.confirm(
                `Are you sure you want to delete ${employeeName}?`
            );


        if (!confirmed) {
            return;
        }


        try {

            await employeeService
                .deleteEmployee(
                    employee.id
                );


            /*
            |------------------------------------------------------------------
            | Reload current page
            |------------------------------------------------------------------
            */

            await fetchEmployees();

        } catch (error) {

            console.error(
                "Employee delete error:",
                error
            );


            alert(
                error.response?.data?.message ||
                "Unable to delete employee."
            );

        }

    };


    /*
    |--------------------------------------------------------------------------
    | Sorting
    |--------------------------------------------------------------------------
    */

    const handleSort = (
        column
    ) => {

        setParams((prev) => {

            const direction =
                prev.sort === column
                    ? prev.direction === "asc"
                        ? "desc"
                        : "asc"
                    : "asc";


            return {

                ...prev,

                page: 1,

                sort: column,

                direction,

            };

        });

    };


    /*
    |--------------------------------------------------------------------------
    | Pagination
    |--------------------------------------------------------------------------
    */

    const handlePageChange = (
        page
    ) => {

        const lastPage =
            pagination?.last_page ?? 1;


        if (
            page < 1 ||
            page > lastPage
        ) {
            return;
        }


        updateParams({

            page,

        });

    };


    /*
    |--------------------------------------------------------------------------
    | Page Size
    |--------------------------------------------------------------------------
    */

    const handlePageSizeChange = (
        perPage
    ) => {

        updateParams({

            page: 1,

            per_page:
                Number(perPage),

        });

    };


    /*
    |--------------------------------------------------------------------------
    | Table Columns
    |--------------------------------------------------------------------------
    |
    | useMemo prevents recreating the column configuration on every render.
    |
    */

    const columns = useMemo(() => [

        /*
        |--------------------------------------------------------------------------
        | #
        |--------------------------------------------------------------------------
        */

        {
            key: "id",

            label: "#",

            sortable: false,

            render: (
                employee,
                index
            ) => {

                const currentPage =
                    pagination?.current_page ??
                    params.page;

                const currentPerPage =
                    pagination?.per_page ??
                    params.per_page;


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


        /*
        |--------------------------------------------------------------------------
        | Employee
        |--------------------------------------------------------------------------
        */

        {
            key: "employee_code",

            label: "Employee",

            sortable: true,

            render: (
                employee
            ) => {

                const firstName =
                    employee.first_name || "";

                const lastName =
                    employee.last_name || "";

                const initials =
                    `${firstName.charAt(0)}${lastName.charAt(0)}`
                        .toUpperCase();


                return (

                    <div className="flex items-center gap-3">

                        {/* Avatar */}

                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-semibold text-blue-700">

                            {initials || "E"}

                        </div>


                        {/* Employee Information */}

                        <div className="min-w-0">

                            <p className="truncate font-medium text-gray-800">

                                {firstName}{" "}

                                {lastName}

                            </p>


                            <p className="truncate text-xs text-gray-500">

                                {employee.employee_code ||
                                    "No employee code"}

                            </p>

                        </div>

                    </div>

                );

            },

        },


        /*
        |--------------------------------------------------------------------------
        | Email
        |--------------------------------------------------------------------------
        */

        {
            key: "email",

            label: "Email",

            sortable: true,

            render: (
                employee
            ) => (

                <span className="text-sm text-gray-600">

                    {employee.email || "N/A"}

                </span>

            ),

        },


        /*
        |--------------------------------------------------------------------------
        | Department
        |--------------------------------------------------------------------------
        */

        {
            key: "department.name",

            label: "Department",

            sortable: false,

            render: (
                employee
            ) => (

                <span className="text-sm text-gray-600">

                    {employee.department?.name ||
                        "N/A"}

                </span>

            ),

        },


        /*
        |--------------------------------------------------------------------------
        | Designation
        |--------------------------------------------------------------------------
        */

        {
            key: "designation.name",

            label: "Designation",

            sortable: false,

            render: (
                employee
            ) => (

                <span className="text-sm text-gray-600">

                    {employee.designation?.name ||
                        "N/A"}

                </span>

            ),

        },


        /*
        |--------------------------------------------------------------------------
        | Status
        |--------------------------------------------------------------------------
        */

        {
            key: "status",

            label: "Status",

            sortable: true,

            render: (
                employee
            ) => {

                const active =
                    isEmployeeActive(
                        employee
                    );


                return (

                    <button
                        type="button"
                        onClick={() =>
                            handleStatusToggle(
                                employee
                            )
                        }
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition ${
                            active
                                ? "bg-green-600"
                                : "bg-gray-300"
                        }`}
                        title={
                            active
                                ? "Deactivate employee"
                                : "Activate employee"
                        }
                        aria-label={
                            active
                                ? "Deactivate employee"
                                : "Activate employee"
                        }
                    >

                        <span
                            className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition ${
                                active
                                    ? "translate-x-6"
                                    : "translate-x-1"
                            }`}
                        />

                    </button>

                );

            },

        },


        /*
        |--------------------------------------------------------------------------
        | Actions
        |--------------------------------------------------------------------------
        */

        {
            key: "actions",

            label: "Actions",

            sortable: false,

            render: (
                employee
            ) => (

                <div className="flex items-center gap-2">

                    {/* View */}

                    <button
                        type="button"
                        onClick={() =>
                            navigate(
                                `/employees/${employee.id}`
                            )
                        }
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-gray-200 text-gray-600 transition hover:bg-gray-50 hover:text-gray-900"
                        title="View employee"
                        aria-label="View employee"
                    >

                        <Eye size={16} />

                    </button>


                    {/* Edit */}

                    <button
                        type="button"
                        onClick={() =>
                            navigate(
                                `/employees/${employee.id}/edit`
                            )
                        }
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-gray-200 text-blue-600 transition hover:bg-blue-50"
                        title="Edit employee"
                        aria-label="Edit employee"
                    >

                        <Pencil size={16} />

                    </button>


                    {/* Delete */}

                    <button
                        type="button"
                        onClick={() =>
                            handleDelete(
                                employee
                            )
                        }
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-gray-200 text-red-600 transition hover:bg-red-50"
                        title="Delete employee"
                        aria-label="Delete employee"
                    >

                        <Trash2 size={16} />

                    </button>

                </div>

            ),

        },

    ], [
        pagination?.current_page,
        pagination?.per_page,
        params.page,
        params.per_page,
        navigate,
    ]);


    /*
    |--------------------------------------------------------------------------
    | Render
    |--------------------------------------------------------------------------
    */

    return (

        <DashboardLayout>

            <div className="space-y-6 p-6">

                {/* Header */}

                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

                    <div>

                        <h1 className="text-2xl font-bold text-gray-800">

                            Employees

                        </h1>


                        <p className="mt-1 text-sm text-gray-500">

                            Manage employees, departments,
                            designations and account status.

                        </p>

                    </div>


                    <button
                        type="button"
                        onClick={() =>
                            navigate(
                                "/employees/create"
                            )
                        }
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
                    >

                        <Plus size={18} />

                        Add Employee

                    </button>

                </div>


                {/* Filters */}

                <EmployeeFilters
                    params={params}
                    setParams={setParams}
                />


                {/* Error */}

                {error && (

                    <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">

                        {error}

                    </div>

                )}


                {/* Data Table */}

                <DataTable

                    data={employees}

                    columns={columns}

                    rowKey="id"

                    loading={loading}

                    error={null}

                    /*
                    |------------------------------------------------------------------
                    | EmployeeFilters handles employee-specific search.
                    |------------------------------------------------------------------
                    */

                    searchable={false}

                    sortable={true}

                    sort={params.sort}

                    direction={
                        params.direction
                    }

                    onSort={handleSort}

                    /*
                    |------------------------------------------------------------------
                    | Server-side pagination
                    |------------------------------------------------------------------
                    */

                    pagination={pagination}

                    page={params.page}

                    perPage={
                        params.per_page
                    }

                    onPageChange={
                        handlePageChange
                    }

                    onPerPageChange={
                        handlePageSizeChange
                    }

                    perPageOptions={[
                        10,
                        25,
                        50,
                    ]}

                    /*
                    |------------------------------------------------------------------
                    | Refresh
                    |------------------------------------------------------------------
                    */

                    refreshable={true}

                    onRefresh={
                        fetchEmployees
                    }

                    /*
                    |------------------------------------------------------------------
                    | Empty State
                    |------------------------------------------------------------------
                    */

                    emptyMessage={
                        "No employees found."
                    }

                    /*
                    |------------------------------------------------------------------
                    | Table Header
                    |------------------------------------------------------------------
                    */

                    title="Employee List"

                    description="View and manage employee records."

                />

            </div>

        </DashboardLayout>

    );

};


export default EmployeeList;
