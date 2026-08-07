import { useState } from "react";

import DashboardLayout from "../../layouts/DashboardLayout";
import EmployeeTable from "../../components/Employee/EmployeeTable";
import SearchBox from "../../components/Employee/SearchBox";
import Pagination from "../../components/Employee/Pagination";
import Toolbar from "../../components/Employee/Toolbar";
import EmployeeFilters from "../../components/Employee/EmployeeFilters";
import PageSizeSelector from "../../components/Employee/PageSizeSelector";
import useEmployees from "../../hooks/useEmployees";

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

    console.log(employees);
    return (

        <DashboardLayout>

            <div className="space-y-3">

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
                />
                    
                {/* <pre>
                    {JSON.stringify(employees, null, 2)}
                </pre> */}
                <PageSizeSelector
                    params={params}
                    setParams={setParams}
                />
                <Pagination
                    pagination={pagination}
                    params={params}
                    setParams={setParams}
                />

                {/* <Pagination
                    pagination={pagination}
                    filters={filters}
                    setFilters={setFilters}
                /> */}
                

            </div>

        </DashboardLayout>

    );

}