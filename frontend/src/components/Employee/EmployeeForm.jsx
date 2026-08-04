import { useEffect, useState } from "react";
import InputField from "./InputField";
import DateField from "./DateField";
import ImageUpload from "./ImageUpload";
import useEmployeeForm from "../../hooks/useEmployeeForm";
import employeeService from "../../services/employeeService";

export default function EmployeeForm() {

    const {
        register,
        handleSubmit,
        setValue,
        reset,
        formState: { errors },
    } = useEmployeeForm();

    const [departments, setDepartments] = useState([]);
    const [designations, setDesignations] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        loadDepartments();
        loadDesignations();
    }, []);

    const loadDepartments = async () => {
        try {
            const response = await employeeService.getDepartments();
            setDepartments(response.data.data);
        } catch (error) {
            console.error(error);
        }
    };

    const loadDesignations = async () => {

        try {

            const response = await employeeService.getDesignations();

            setDesignations(response.data.data);

        } catch (error) {

            console.error(error);

        }

    };

    const onSubmit = async (data) => {

        console.log("SUCCESS");
        console.log(data);

        try {

            setLoading(true);

            const formData = new FormData();

            Object.keys(data).forEach((key) => {

                formData.append(key, data[key]);

            });

            const response = await employeeService.createEmployee(formData);

            alert(response.data.message);

            reset();

        } catch (error) {

            console.error(error);

            if (error.response?.status === 422) {

                console.log(error.response.data.errors);

            } else {

                alert("Unable to save employee.");

            }

        } finally {

            setLoading(false);

        }

    };

    const onError = (errors) => {

        console.log("FAILED");

        Object.entries(errors).forEach(([key, value]) => {

            console.log(`${key} => ${value.message}`);

        });

    };

    return (

        <form
            onSubmit={handleSubmit(onSubmit, onError)}
            className="space-y-6"
        >

            <ImageUpload
                register={register}
                setValue={setValue}
            />

            <div className="grid grid-cols-2 gap-4">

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
                        <p className="text-red-500 text-sm">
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
                        <option value="">Select Department</option>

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
                        <p className="text-red-500 text-sm">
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
                        <option value="">Select Designation</option>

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
                        <p className="text-red-500 text-sm">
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

            </div>

            <div className="flex justify-end gap-3">

                <button
                    type="button"
                    className="px-5 py-2 border rounded-lg"
                >
                    Cancel
                </button>

                <button
                    type="submit"
                    disabled={loading}
                    className="px-5 py-2 bg-blue-600 text-white rounded-lg"
                >
                    {loading ? "Saving..." : "Save Employee"}
                </button>

            </div>

        </form>

    );
}