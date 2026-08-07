import { useEffect, useState } from "react";
import InputField from "./InputField";
import DateField from "./DateField";
import ImageUpload from "./ImageUpload";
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
    | Load Dropdowns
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

        reset({

            employee_code: employee.employee_code || "",

            first_name: employee.first_name || "",

            last_name: employee.last_name || "",

            email: employee.email || "",

            phone: employee.phone || "",

            dob: employee.dob || "",

            gender: employee.gender || "",

            joining_date: employee.joining_date || "",

            department_id:
                employee.department?.id?.toString() || "",

            designation_id:
                employee.designation?.id?.toString() || "",

            manager_id: employee.manager?.id || "",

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
        reset,
    ]);

    /*
    |--------------------------------------------------------------------------
    | Departments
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
    | Designations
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

    /*
    |--------------------------------------------------------------------------
    | Submit
    |--------------------------------------------------------------------------
    */

    const onSubmit = async (data) => {

        try {

            setLoading(true);

            const formData = new FormData();

            Object.entries(data).forEach(([key, value]) => {

                if (key === "photo") {

                    if (value instanceof File) {

                        formData.append("photo", value);

                    }

                } else if (
                    key === "department_id" ||
                    key === "designation_id" ||
                    key === "manager_id"
                ) {

                    formData.append(key, Number(value));

                } else {

                    formData.append(key, value ?? "");

                }

            });

            if (isEdit) {

                formData.append("_method", "PUT");

            }

            let response;

            if (isEdit) {

                response =
                    await employeeService.updateEmployee(
                        employee.id,
                        formData
                    );

            } else {

                response =
                    await employeeService.createEmployee(
                        formData
                    );

            }

            alert(response.data.message);

            if (!isEdit) {

                reset();

            }

        } catch (error) {

            if (error.response?.status === 422) {

                Object.entries(
                    error.response.data.errors
                ).forEach(([field, messages]) => {

                    setError(field, {
                        type: "server",
                        message: messages[0],
                    });

                });

            } else {

                alert(
                    error.response?.data?.message ??
                    "Unable to save employee."
                );

            }

        } finally {

            setLoading(false);

        }

    };

    const onError = (errors) => {

        Object.entries(errors).forEach(([key, value]) => {

            console.log(key, value.message);

        });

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

            {/* Gender */}

            <div>

                <label className="block mb-1 font-medium">
                    Gender
                </label>

                <select
                    {...register("gender")}
                    className="w-full border rounded-lg p-2"
                >
                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                </select>

                {errors.gender && (
                    <p className="text-red-500 text-sm mt-1">
                        {errors.gender.message}
                    </p>
                )}

            </div>

            {/* Department */}

            <div>

                <label className="block mb-1 font-medium">
                    Department
                </label>

                <select
                    {...register("department_id")}
                    className="w-full border rounded-lg p-2"
                >
                    <option value="">
                        Select Department
                    </option>

                    {departments.map((department) => (

                        <option
                            key={department.id}
                            value={department.id}
                        >
                            {department.name}
                        </option>

                    ))}

                </select>

                {errors.department_id && (
                    <p className="text-red-500 text-sm mt-1">
                        {errors.department_id.message}
                    </p>
                )}

            </div>

            {/* Designation */}

            <div>

                <label className="block mb-1 font-medium">
                    Designation
                </label>

                <select
                    {...register("designation_id")}
                    className="w-full border rounded-lg p-2"
                >
                    <option value="">
                        Select Designation
                    </option>

                    {designations.map((designation) => (

                        <option
                            key={designation.id}
                            value={designation.id}
                        >
                            {designation.name}
                        </option>

                    ))}

                </select>

                {errors.designation_id && (
                    <p className="text-red-500 text-sm mt-1">
                        {errors.designation_id.message}
                    </p>
                )}

            </div>

            <DateField
                label="Joining Date"
                name="joining_date"
                register={register}
                error={errors.joining_date}
            />

            {/* Status */}

            <div>

                <label className="block mb-1 font-medium">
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

            {/* Password only while creating */}

            {!isEdit && (

                <>
                    <InputField
                        label="Password"
                        name="password"
                        type="password"
                        register={register}
                        error={errors.password}
                    />

                    <InputField
                        label="Confirm Password"
                        name="password_confirmation"
                        type="password"
                        register={register}
                        error={errors.password_confirmation}
                    />
                </>

            )}

        </div>

        <div className="flex justify-end gap-3">

            <button
                type="button"
                onClick={() => reset()}
                className="px-5 py-2 border rounded-lg hover:bg-gray-100"
            >
                Reset
            </button>

            <button
                type="submit"
                disabled={loading}
                className="px-5 py-2 bg-blue-600 text-white rounded-lg disabled:bg-gray-400"
            >
                {loading
                    ? (isEdit ? "Updating..." : "Saving...")
                    : (isEdit ? "Update Employee" : "Save Employee")}
            </button>

        </div>

    </form>

);
}