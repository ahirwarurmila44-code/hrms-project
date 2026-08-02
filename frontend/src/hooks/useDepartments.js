import { useEffect, useState } from "react";
import departmentService from "../services/departmentService";

export default function useDepartments() {

    const [departments, setDepartments] = useState([]);

    useEffect(() => {

        loadDepartments();

    }, []);

    async function loadDepartments() {

        try {

            const response =
                await departmentService.dropdown();

            setDepartments(response.data.data);

        }

        catch (error) {

            console.error(error);

        }

    }

    return departments;

}