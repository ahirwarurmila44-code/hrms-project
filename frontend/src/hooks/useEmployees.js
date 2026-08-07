import { useEffect, useState } from "react";
import employeeService from "../services/employeeService";

export default function useEmployees() {

    const [employees, setEmployees] = useState([]);

    const [loading, setLoading] = useState(true);

    const [pagination, setPagination] = useState({});

    const [filters, setFilters] = useState({

        page: 1,

        search: "",

        department: "",

        status: "",

        sort: "employee_code",

        direction: "asc",

        per_page: 10

    });

    useEffect(() => {

        loadEmployees();

    }, [filters]);

    async function loadEmployees() {

        try {

            setLoading(true);

            const response = await employeeService.getEmployees(filters);

            setEmployees(response.data.data);

            setPagination(response.data.meta);

        } finally {

            setLoading(false);

        }

    }

    return {

        employees,

        loading,

        pagination,

        filters,

        setFilters,

        refresh: loadEmployees

    };

}