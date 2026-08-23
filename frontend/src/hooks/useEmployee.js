import { useEffect, useState } from "react";
import employeeService from "../services/employeeService";

export default function useEmployee(id) {

    const [employee, setEmployee] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadEmployee();
    }, [id]);

    async function loadEmployee() {
        try {
            setLoading(true);

            const response = await employeeService.getEmployee(id);

            setEmployee(response.data.data);

        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }

    return {
        employee,
        loading,
        refresh: loadEmployee,
    };
}