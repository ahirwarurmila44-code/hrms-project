import { useForm } from "react-hook-form";

export default function useEmployeeForm() {

    return useForm({

        defaultValues: {

            employee_code: "",

            first_name: "",

            last_name: "",

            email: "",

            phone: "",

            gender: "",

            date_of_birth: "",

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