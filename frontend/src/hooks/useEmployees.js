import { useEffect, useState } from "react";
import employeeService from "../services/employeeService";

const useEmployees = (params) => {

    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(true);
    const [pagination, setPagination] = useState({});
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchEmployees();
    }, [JSON.stringify(params)]);

    useEffect(() => {
        console.log("Employees State:", employees);
    }, [employees]);

    const fetchEmployees = async () => {

        try {

            setLoading(true);

            const response = await employeeService.getEmployees(params);

            console.log("API Response:", response.data);
            console.log("Employees Array:", response.data.data);

            setEmployees(response.data.data);
            setPagination(response.data.meta);

        } catch (err) {

            console.error(err);
            setError(err);

        } finally {

            setLoading(false);

        }
    };

    return {
        employees,
        pagination,
        loading,
        error,
        fetchEmployees
    };
};

export default useEmployees;