import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import employeeSchema from "../validation/employeeSchema";

export default function useEmployeeForm(employee = null) {

    const {
        register,
        handleSubmit,
        setValue,
        reset,
        watch,
        formState: {
            errors,
            isSubmitting
        }
    } = useForm({
        resolver: zodResolver(employeeSchema),

        defaultValues: {
            employee_code: employee?.employee_code ?? "",
            first_name: employee?.first_name ?? "",
            last_name: employee?.last_name ?? "",
            email: employee?.email ?? "",
            phone: employee?.phone ?? "",
            gender: employee?.gender ?? "",
            department_id: employee?.department_id ?? "",
            designation_id: employee?.designation_id ?? "",
            joining_date: employee?.joining_date ?? "",
            status: employee?.status ?? "active",
            photo: null
        }
    });

    return {
        register,
        handleSubmit,
        setValue,
        reset,
        watch,
        errors,
        isSubmitting
    };
}

// import { useForm } from "react-hook-form";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { employeeSchema } from "../schemas/employeeSchema";

// export default function useEmployeeForm() {

//     return useForm({

//         resolver: zodResolver(employeeSchema),

//         defaultValues: {

//             employee_code: "",

//             first_name: "",

//             last_name: "",

//             email: "",

//             phone: "",

//             dob: "", 

//             gender: "",

//             joining_date: "",

//             department_id: "",

//             designation_id: "",

//             manager_id: "",

//             status: "active",

//             password: "",

//             password_confirmation: "",

//             photo: null

//         }

//     });

// }