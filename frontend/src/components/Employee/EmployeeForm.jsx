import { useEffect, useState } from "react";

import InputField from "./InputField";
import DateField from "./DateField";
import ImageUpload from "./ImageUpload";
import SelectField from "./SelectField";

import useEmployeeForm from "../../hooks/useEmployeeForm";
import employeeService from "../../services/employeeService";

export default function EmployeeForm({
    employee = null,
    isEdit = false,
}) {

    const {
        register,
        handleSubmit,
        setValue,
        reset,
        setError,
        formState: { errors },
    } = useEmployeeForm();

    const [departments, setDepartments] = useState([]);
    const [designations, setDesignations] = useState([]);
    const [loading, setLoading] = useState(false);

    /*
    |--------------------------------------------------------------------------
    | Load Departments & Designations
    |--------------------------------------------------------------------------
    */

    useEffect(() => {

        loadDepartments();
        loadDesignations();

    }, []);

    /*
    |--------------------------------------------------------------------------
    | Populate Edit Form
    |--------------------------------------------------------------------------
    */

useEffect(() => {

    if (
        !isEdit ||
        !employee ||
        departments.length === 0 ||
        designations.length === 0
    ) {
        return;
    }

    console.log("EMPLOYEE:", employee);
    console.log("DEPARTMENTS:", departments);
    console.log("DESIGNATIONS:", designations);

    const departmentId = employee.department?.id
        ? String(employee.department.id)
        : "";

    const designationId = employee.designation?.id
        ? String(employee.designation.id)
        : "";

    console.log("SETTING DEPARTMENT:", departmentId);
    console.log("SETTING DESIGNATION:", designationId);

    reset({

        employee_code: employee.employee_code || "",

        first_name: employee.first_name || "",

        last_name: employee.last_name || "",

        email: employee.email || "",

        phone: employee.phone || "",

        dob: employee.dob
            ? String(employee.dob).substring(0, 10)
            : "",

        gender: employee.gender || "",

        joining_date: employee.joining_date
            ? String(employee.joining_date).substring(0, 10)
            : "",

        department_id: departmentId,

        designation_id: designationId,

        manager_id: employee.manager?.id
            ? String(employee.manager.id)
            : "",

        status: employee.status || "active",

        password: "",

        password_confirmation: "",

        photo: null,

    });

}, [
    employee,
    isEdit,
    departments,
    designations,
    reset
]);
    /*
    |--------------------------------------------------------------------------
    | Load Departments
    |--------------------------------------------------------------------------
    */

    const loadDepartments = async () => {

        try {

            const response =
                await employeeService.getDepartments();

            setDepartments(response.data.data);

        } catch (error) {

            alert(
                error.response?.data?.message ||
                "Unable to load departments."
            );

        }

    };

    /*
    |--------------------------------------------------------------------------
    | Load Designations
    |--------------------------------------------------------------------------
    */

    const loadDesignations = async () => {

        try {

            const response =
                await employeeService.getDesignations();

            setDesignations(response.data.data);

        } catch (error) {

            alert(
                error.response?.data?.message ||
                "Unable to load designations."
            );

        }

    };


    // const handleStatusToggle = async (employee) => {

    //     try {

    //         await employeeService.toggleEmployeeStatus(
    //             employee.id
    //         );

    //         // Reload employees
    //         loadEmployees();

    //     } catch (error) {

    //         console.error(
    //             "STATUS TOGGLE ERROR:",
    //             error
    //         );

    //         alert(
    //             error.response?.data?.message ||
    //             "Unable to update employee status."
    //         );

    //     }

    // };
    /*
    |--------------------------------------------------------------------------
    | Submit
    |--------------------------------------------------------------------------
    */

    const onError = (formErrors) => {

        console.log(
            "========== FORM VALIDATION ERROR =========="
        );

        console.log(formErrors);

        Object.entries(formErrors).forEach(
            ([field, error]) => {

                console.log(
                    `${field}:`,
                    error?.message
                );

            }
        );

        alert(
            "Please fix the validation errors before updating."
        );

    };
    const onSubmit = async (data) => {

        console.log("========== FORM SUBMITTED ==========");
        console.log("FORM DATA:", data);

        try {

            setLoading(true);

            const formData = new FormData();

            Object.entries(data).forEach(([key, value]) => {

                if (key === "photo") {

                    if (value instanceof File) {
                        formData.append("photo", value);
                    }

                    return;
                }

                if (
                    key === "department_id" ||
                    key === "designation_id" ||
                    key === "manager_id"
                ) {

                    if (value !== "" && value !== null) {

                        formData.append(
                            key,
                            Number(value)
                        );

                    }

                    return;
                }

                formData.append(
                    key,
                    value ?? ""
                );

            });

            /*
            |--------------------------------------------------------------------------
            | Laravel PUT
            |--------------------------------------------------------------------------
            */

            if (isEdit) {

                formData.append("_method", "PUT");

            }

            console.log("========== FORMDATA ==========");

            for (const [key, value] of formData.entries()) {

                console.log(key, value);

            }

            let response;

            if (isEdit) {

                console.log(
                    "UPDATING EMPLOYEE:",
                    employee.id
                );

                response =
                    await employeeService.updateEmployee(
                        employee.id,
                        formData
                    );

            } else {

                console.log("CREATING EMPLOYEE");

                response =
                    await employeeService.createEmployee(
                        formData
                    );

            }

            console.log(
                "API RESPONSE:",
                response.data
            );

            alert(response.data.message);

        } catch (error) {

            console.log(
                "SUBMIT ERROR:",
                error
            );

            if (error.response?.status === 422) {

                const serverErrors =
                    error.response.data.errors || {};

                Object.entries(serverErrors).forEach(
                    ([field, messages]) => {

                        setError(field, {
                            type: "server",
                            message: messages[0],
                        });

                    }
                );

            } else {

                alert(
                    error.response?.data?.message ||
                    "Unable to update employee."
                );

            }

        } finally {

            setLoading(false);

        }

    };
    return (

        <form
            onSubmit={handleSubmit(onSubmit, onError)}
            className="space-y-6"
        >

            <ImageUpload
                setValue={setValue}
                image={employee?.photo_url}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                <InputField
                    label="Employee Code"
                    name="employee_code"
                    register={register}
                    error={errors.employee_code}
                />

                <InputField
                    label="First Name"
                    name="first_name"
                    register={register}
                    error={errors.first_name}
                />

                <InputField
                    label="Last Name"
                    name="last_name"
                    register={register}
                    error={errors.last_name}
                />

                <InputField
                    label="Email"
                    name="email"
                    type="email"
                    register={register}
                    error={errors.email}
                />

                <InputField
                    label="Phone"
                    name="phone"
                    register={register}
                    error={errors.phone}
                />

                <DateField
                    label="Date of Birth"
                    name="dob"
                    register={register}
                    error={errors.dob}
                />

                <SelectField
                    label="Gender"
                    name="gender"
                    register={register}
                    error={errors.gender}
                    options={[
                        {
                            id: "Male",
                            name: "Male",
                        },
                        {
                            id: "Female",
                            name: "Female",
                        },
                        {
                            id: "Other",
                            name: "Other",
                        },
                    ]}
                />

                <SelectField
                    label="Department"
                    name="department_id"
                    register={register}
                    options={departments}
                    error={errors.department_id}
                />

                <SelectField
                    label="Designation"
                    name="designation_id"
                    register={register}
                    options={designations}
                    error={errors.designation_id}
                />

                <DateField
                    label="Joining Date"
                    name="joining_date"
                    register={register}
                    error={errors.joining_date}
                />

                <SelectField
                    label="Status"
                    name="status"
                    register={register}
                    error={errors.status}
                    options={[
                        {
                            id: "active",
                            name: "Active",
                        },
                        {
                            id: "inactive",
                            name: "Inactive",
                        },
                    ]}
                />

            </div>

            <div className="flex justify-end gap-3">

                <button type="button" onClick={() => reset()} className="px-5 py-2 border rounded-lg">
                    Reset
                </button>

                <button
                    type="submit"
                    disabled={loading}
                    className="px-5 py-2 bg-blue-600 text-white rounded-lg disabled:bg-gray-400"
                >
                    {loading
                        ? (isEdit ? "Updating..." : "Saving...")
                        : (isEdit
                            ? "Update Employee"
                            : "Save Employee"
                        )
                    }
                </button>

            </div>

        </form>

    );
}