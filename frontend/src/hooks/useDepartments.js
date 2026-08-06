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

            // console.error(error);

        //     alert(
        //     error.response?.data?.message ??
        //     "Unable to load departments."
        // );

         toast.error(
            error.response?.data?.message ??
            "Unable to load departments."
        );

        }

    }

    return departments;

}