import { z } from "zod";

export const employeeSchema = z
    .object({

        employee_code: z
            .string()
            .min(3, "Employee code must be at least 3 characters"),

        first_name: z
            .string()
            .min(2, "First name must be at least 2 characters"),

        last_name: z
            .string()
            .min(2, "Last name must be at least 2 characters"),

        email: z
            .string()
            .email("Invalid email address"),

        phone: z
            .string()
            .min(10, "Phone must be at least 10 characters")
            .max(15, "Phone cannot exceed 15 characters"),

        dob: z
            .string()
            .optional(),

        gender: z
            .string()
            .min(1, "Gender is required"),

        department_id: z
            .string()
            .min(1, "Department is required"),

        designation_id: z
            .string()
            .min(1, "Designation is required"),

        manager_id: z
            .string()
            .optional(),

        joining_date: z
            .string()
            .min(1, "Joining date is required"),

        status: z
            .string()
            .min(1, "Status is required"),

        password: z
            .string()
            .optional(),

        password_confirmation: z
            .string()
            .optional(),

        photo: z
            .any()
            .optional(),

    })
    .refine(
        (data) => data.password === data.password_confirmation,
        {
            path: ["password_confirmation"],
            message: "Passwords do not match",
        }
    );