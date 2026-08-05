import { z } from "zod";

export const employeeSchema = z
    .object({

        employee_code: z
            .string()
            .min(3, "Employee Code is required"),

        first_name: z
            .string()
            .min(2, "First Name is required"),

        last_name: z
            .string()
            .min(2, "Last Name is required"),

        email: z
            .email("Invalid Email Address"),

        phone: z
            .string()
            .min(10, "Phone number must be at least 10 digits")
            .max(15),

        dob: z
            .string()
            .min(1, "Date of Birth is required"),
            
        gender: z
            .string()
            .min(1, "Please select gender"),

        department_id: z
            .string()
            .min(1, "Department is required"),

        designation_id: z
            .string()
            .min(1, "Designation is required"),

        joining_date: z
            .string()
            .min(1, "Joining Date is required"),

        status: z
            .string(),

        password: z
            .string()
            .min(8, "Password must be at least 8 characters"),

        password_confirmation: z
            .string(),

        photo: z
            .any()
            .optional()

    })
    .refine(
        (data) => data.password === data.password_confirmation,
        {
            path: ["password_confirmation"],
            message: "Passwords do not match",
        }
    );