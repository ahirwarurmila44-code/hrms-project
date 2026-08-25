import { useState } from "react";
import { Link } from "react-router-dom";
import DashboardLayout from "../../layouts/DashboardLayout";

import EmployeeTable from "../../components/Employee/EmployeeTable";
import SearchBox from "../../components/Employee/SearchBox";
import Pagination from "../../components/Employee/Pagination";
import Toolbar from "../../components/Employee/Toolbar";
import EmployeeFilters from "../../components/Employee/EmployeeFilters";
import PageSizeSelector from "../../components/Employee/PageSizeSelector";

import useEmployees from "../../hooks/useEmployees";
import employeeService from "../../services/employeeService";

// Implement features:

// /Backend

// Advanced validation
// Database indexes
// Query optimization
// API filtering architecture
// Transactions
// Exception handling
// Centralized API responses
// Audit logs
// Authorization review
// N+1 query detection
// Automated tests

// React

// Reusable Employee Form
// React Hook Form
// Zod validation
// Loading/Error/Empty states
// Search + filters
// Pagination
// Delete/restore UI
// Axios interceptors
export default function EmployeeList() {

    const [params, setParams] = useState({

        page: 1,

        search: "",

        department: "",

        status: "",

        sort: "employee_code",

        direction: "asc",

        per_page: 10,

    });


    const {
        employees,
        pagination,
        loading,
        fetchEmployees,
    } = useEmployees(params);


    /*
    |--------------------------------------------------------------------------
    | Status Toggle
    |--------------------------------------------------------------------------
    */

    const handleStatusToggle = async (employee) => {

        try {

            // console.log(
            //     "STATUS TOGGLE:",
            //     employee
            // );

            const response =
                await employeeService.toggleEmployeeStatus(
                    employee.id
                );

            // console.log(
            //     "STATUS RESPONSE:",
            //     response.data
            // );

            await fetchEmployees();

        } catch (error) {

            // console.error(
            //     "STATUS TOGGLE ERROR:",
            //     error
            // );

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

    const handleDelete = async (employee) => {

        if (!employee?.id) {
            return;
        }

        const confirmed = window.confirm(
            `Are you sure you want to delete ${employee.first_name} ${employee.last_name}?`
        );

        if (!confirmed) {
            return;
        }

        try {

            await employeeService.deleteEmployee(
                employee.id
            );

            /*
            |--------------------------------------------------------------------------
            | Reload current page
            |--------------------------------------------------------------------------
            */

            await fetchEmployees();

        } catch (error) {

            // console.error(
            //     "DELETE EMPLOYEE ERROR:",
            //     error
            // );

            alert(
                error.response?.data?.message ||
                "Unable to delete employee."
            );

        }

    };


    /*
    |--------------------------------------------------------------------------
    | Page Change
    |--------------------------------------------------------------------------
    */

    const handlePageChange = (page) => {

        setParams((prev) => ({

            ...prev,

            page,

        }));

    };


    /*
    |--------------------------------------------------------------------------
    | Page Size Change
    |--------------------------------------------------------------------------
    */

    const handlePageSizeChange = (perPage) => {

        setParams((prev) => ({

            ...prev,

            page: 1,

            per_page: perPage,

        }));

    };


    return (

        <DashboardLayout>

            <div className="space-y-4">

                <Toolbar
                    onRefresh={fetchEmployees}
                />


                <SearchBox
                    params={params}
                    setParams={setParams}
                />


                <EmployeeFilters
                    params={params}
                    setParams={setParams}
                />


                <EmployeeTable
                    employees={employees}
                    loading={loading}
                    onDelete={handleDelete}
                    onStatusToggle={handleStatusToggle}
                />


                {/* Bottom Controls */}

                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

                    <PageSizeSelector
                        params={params}
                        onChange={handlePageSizeChange}
                    />


                    <Pagination
                        pagination={pagination}
                        currentPage={params.page}
                        onPageChange={handlePageChange}
                    />

                </div>

            </div>

        </DashboardLayout>

    );

}