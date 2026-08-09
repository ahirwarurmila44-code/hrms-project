import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";

import useDepartment from "../../hooks/useDepartment";

const departmentSchema = z.object({
    code: z
        .string()
        .min(2, "Department code must be at least 2 characters.")
        .max(20, "Department code must not exceed 20 characters."),

    name: z
        .string()
        .min(2, "Department name must be at least 2 characters.")
        .max(100, "Department name must not exceed 100 characters."),

    description: z
        .string()
        .max(
            500,
            "Description must not exceed 500 characters."
        )
        .optional(),

    // Database uses 1 / 0
    status: z.enum([
        "1",
        "0",
    ]),
});

export default function DepartmentForm({
    department = null,
    isEdit = false,
}) {
    const navigate = useNavigate();

    const {
        createDepartment,
        updateDepartment,
        loading,
    } = useDepartment();

    const {
        register,
        handleSubmit,
        reset,
        setError,
        formState: {
            errors,
        },
    } = useForm({
        resolver: zodResolver(departmentSchema),

        defaultValues: {
            code: "",
            name: "",
            description: "",
            status: "1",
        },
    });

    /*
    |--------------------------------------------------------------------------
    | Populate Edit Form
    |--------------------------------------------------------------------------
    */

    useEffect(() => {
        if (!department) {
            return;
        }

        reset({
            code: department.code || "",

            name: department.name || "",

            description: department.description || "",

            // Important:
            // Convert database value to string
            status: String(
                department.status ?? "1"
            ),
        });

    }, [
        department,
        reset,
    ]);

    /*
    |--------------------------------------------------------------------------
    | Submit
    |--------------------------------------------------------------------------
    */

   const onSubmit = async (formData) => {
    try {
        const payload = {
            ...formData,

            status: Number(formData.status),
        };

        console.log("FORM DATA:", formData);
        console.log("PAYLOAD:", payload);
        console.log(
            "STATUS:",
            payload.status,
            "TYPE:",
            typeof payload.status
        );

        if (isEdit) {
            await updateDepartment(
                department.id,
                payload
            );
        } else {
            await createDepartment(payload);
        }

    } catch (error) {
        console.error(
            "Department submit error:",
            error
        );
    }
};

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-6"
        >

            {/* Code */}

            <div>
                <label className="block mb-1 font-medium">
                    Department Code
                </label>

                <input
                    type="text"
                    {...register("code")}
                    placeholder="Enter department code"
                    className="w-full border rounded-lg p-2"
                />

                {errors.code && (
                    <p className="text-red-500 text-sm mt-1">
                        {errors.code.message}
                    </p>
                )}
            </div>


            {/* Name */}

            <div>
                <label className="block mb-1 font-medium">
                    Department Name
                </label>

                <input
                    type="text"
                    {...register("name")}
                    placeholder="Enter department name"
                    className="w-full border rounded-lg p-2"
                />

                {errors.name && (
                    <p className="text-red-500 text-sm mt-1">
                        {errors.name.message}
                    </p>
                )}
            </div>


            {/* Description */}

            <div>
                <label className="block mb-1 font-medium">
                    Description
                </label>

                <textarea
                    {...register("description")}
                    rows="4"
                    placeholder="Enter department description"
                    className="w-full border rounded-lg p-2"
                />

                {errors.description && (
                    <p className="text-red-500 text-sm mt-1">
                        {errors.description.message}
                    </p>
                )}
            </div>


            {/* Status */}

            <div>
                <label className="block mb-1 font-medium">
                    Status
                </label>

                <select
                    {...register("status", {
                        valueAsNumber: true,
                    })}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2"
                >
                    <option value={1}>
                        Active
                    </option>

                    <option value={0}>
                        Inactive
                    </option>
                </select>

                {errors.status && (
                    <p className="text-red-500 text-sm mt-1">
                        {errors.status.message}
                    </p>
                )}
            </div>


            {/* Buttons */}

            <div className="flex justify-end gap-3">

                <button
                    type="button"
                    onClick={() =>
                        navigate("/departments")
                    }
                    className="px-5 py-2 border rounded-lg"
                >
                    Cancel
                </button>

                <button
                    type="submit"
                    disabled={loading}
                    className="px-5 py-2 bg-blue-600 text-white rounded-lg disabled:bg-gray-400"
                >
                    {loading
                        ? "Saving..."
                        : isEdit
                            ? "Update Department"
                            : "Save Department"
                    }
                </button>

            </div>

        </form>
    );
}