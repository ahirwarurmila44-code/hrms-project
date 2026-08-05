import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { employeeSchema } from "../schemas/employeeSchema";

export default function useEmployeeForm() {

    return useForm({

        resolver: zodResolver(employeeSchema),

        defaultValues: {

            employee_code: "",

            first_name: "",

            last_name: "",

            email: "",

            phone: "",

            dob: "", 

            gender: "",

            joining_date: "",

            department_id: "",

            designation_id: "",

            manager_id: "",

            status: "active",

            password: "",

            password_confirmation: "",

            photo: null

        }

    });

}