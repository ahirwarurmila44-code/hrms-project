import { useEffect } from "react";
import {
    useForm
} from "react-hook-form";

import {
    z
} from "zod";

import {
    zodResolver
} from "@hookform/resolvers/zod";

import { useNavigate } from "react-router-dom";

import useDepartment from "../../hooks/useDepartment";


// Validation schema
const departmentSchema = z.object({

    name: z
        .string()
        .min(
            2,
            "Department name must be at least 2 characters."
        )
        .max(
            100,
            "Department name must not exceed 100 characters."
        ),

    description: z
        .string()
        .max(
            500,
            "Description must not exceed 500 characters."
        )
        .optional(),

    status: z.enum([
        "active",
        "inactive"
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
        formState: {
            errors,
        },
    } = useForm({

        resolver: zodResolver(
            departmentSchema
        ),

        defaultValues: {
            name: "",
            description: "",
            status: "active",
        },

    });


    /**
     * Load department into form
     */
    useEffect(() => {

        if (department) {

            reset({

                name:
                    department.name || "",

                description:
                    department.description || "",

                status:
                    department.status || "active",

            });

        }

    }, [
        department,
        reset,
    ]);


    /**
     * Submit
     */
    const onSubmit = async (data) => {

        try {

            if (isEdit) {

                await updateDepartment(
                    department.id,
                    data
                );

                alert(
                    "Department updated successfully."
                );

            } else {

                await createDepartment(
                    data
                );

                alert(
                    "Department created successfully."
                );

            }

            navigate(
                "/departments"
            );

        } catch (error) {

            console.error(error);

            if (
                error.response?.status === 422
            ) {

                const errors =
                    error.response.data.errors;

                Object.entries(errors || {})
                    .forEach(
                        ([field, messages]) => {

                            console.error(
                                field,
                                messages
                            );

                        }
                    );

                alert(
                    "Validation failed."
                );

            } else {

                alert(
                    error.response?.data?.message ||
                    "Something went wrong."
                );

            }

        }

    };


    return (

        <form
            onSubmit={
                handleSubmit(onSubmit)
            }
            className="space-y-6"
        >

            {/* Name */}

            <div>

                <label
                    className="block mb-1 font-medium"
                >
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

                <label
                    className="block mb-1 font-medium"
                >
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

                <label
                    className="block mb-1 font-medium"
                >
                    Status
                </label>

                <select
                    {...register("status")}
                    className="w-full border rounded-lg p-2"
                >

                    <option value="active">
                        Active
                    </option>

                    <option value="inactive">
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