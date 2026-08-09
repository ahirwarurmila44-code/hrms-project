import {
    useEffect,
    useState,
} from "react";

import {
    useNavigate,
} from "react-router-dom";

import designationService
    from "../../services/designationService";

import departmentService
    from "../../services/departmentService";


export default function DesignationForm({
    designation = null,
    isEdit = false,
}) {

    const navigate = useNavigate();

    const [departments, setDepartments] =
        useState([]);

    const [form, setForm] = useState({
        department_id: "",
        code: "",
        name: "",
        description: "",
        status: "1",
    });

    const [errors, setErrors] =
        useState({});

    const [loading, setLoading] =
        useState(false);


    /*
    |--------------------------------------------------------------------------
    | Load Departments
    |--------------------------------------------------------------------------
    */

    useEffect(() => {

        const loadDepartments = async () => {

            try {

                const response =
                    await departmentService
                        .getDepartmentDropdown();

                const data =
                    response.data?.data ??
                    response.data ??
                    [];

                setDepartments(data);

            } catch (error) {

                console.error(
                    "Department dropdown error:",
                    error
                );

            }

        };

        loadDepartments();

    }, []);


    /*
    |--------------------------------------------------------------------------
    | Populate Edit Form
    |--------------------------------------------------------------------------
    */

    useEffect(() => {

        if (!designation) {
            return;
        }

        setForm({

            department_id:
                designation.department_id ??
                designation.department?.id ??
                "",

            code:
                designation.code ?? "",

            name:
                designation.name ?? "",

            description:
                designation.description ?? "",

            status:
                String(
                    designation.status ? 1 : 0
                ),

        });

    }, [designation]);


    /*
    |--------------------------------------------------------------------------
    | Input Change
    |--------------------------------------------------------------------------
    */

    const handleChange = (e) => {

        const {
            name,
            value,
        } = e.target;

        setForm((previous) => ({
            ...previous,
            [name]: value,
        }));

        setErrors((previous) => ({
            ...previous,
            [name]: undefined,
        }));

    };


    /*
    |--------------------------------------------------------------------------
    | Submit
    |--------------------------------------------------------------------------
    */

    const handleSubmit = async (e) => {

        e.preventDefault();

        setLoading(true);
        setErrors({});

        try {

            const payload = {

                department_id:
                    Number(form.department_id),

                code:
                    form.code.trim(),

                name:
                    form.name.trim(),

                description:
                    form.description.trim(),

                status:
                    Number(form.status),

            };


            if (isEdit) {

                await designationService
                    .updateDesignation(
                        designation.id,
                        payload
                    );

                alert(
                    "Designation updated successfully."
                );

            } else {

                await designationService
                    .createDesignation(payload);

                alert(
                    "Designation created successfully."
                );

            }

            navigate("/designations");

        } catch (error) {

            console.error(
                "Designation submit error:",
                error
            );

            if (
                error.response?.status === 422
            ) {

                setErrors(
                    error.response.data.errors ?? {}
                );

            } else {

                alert(
                    error.response?.data?.message ||
                    "Something went wrong."
                );

            }

        } finally {

            setLoading(false);

        }

    };


    return (

        <form
            onSubmit={handleSubmit}
            className="space-y-6"
        >

            {/* Department */}

            <div>

                <label className="block font-medium mb-1">
                    Department
                    <span className="text-red-500">
                        *
                    </span>
                </label>

                <select
                    name="department_id"
                    value={form.department_id}
                    onChange={handleChange}
                    className="w-full border rounded-lg px-3 py-2"
                >

                    <option value="">
                        Select Department
                    </option>

                    {departments.map(
                        (department) => (

                            <option
                                key={department.id}
                                value={department.id}
                            >
                                {department.name}
                            </option>

                        )
                    )}

                </select>

                {errors.department_id && (

                    <p className="text-red-500 text-sm mt-1">
                        {errors.department_id[0]}
                    </p>

                )}

            </div>


            {/* Code */}

            <div>

                <label className="block font-medium mb-1">
                    Code
                    <span className="text-red-500">
                        *
                    </span>
                </label>

                <input
                    type="text"
                    name="code"
                    value={form.code}
                    onChange={handleChange}
                    placeholder="e.g. DEV"
                    className="w-full border rounded-lg px-3 py-2"
                />

                {errors.code && (

                    <p className="text-red-500 text-sm mt-1">
                        {errors.code[0]}
                    </p>

                )}

            </div>


            {/* Name */}

            <div>

                <label className="block font-medium mb-1">
                    Designation Name
                    <span className="text-red-500">
                        *
                    </span>
                </label>

                <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="e.g. Laravel Developer"
                    className="w-full border rounded-lg px-3 py-2"
                />

                {errors.name && (

                    <p className="text-red-500 text-sm mt-1">
                        {errors.name[0]}
                    </p>

                )}

            </div>


            {/* Description */}

            <div>

                <label className="block font-medium mb-1">
                    Description
                </label>

                <textarea
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    rows="4"
                    className="w-full border rounded-lg px-3 py-2"
                    placeholder="Designation description..."
                />

                {errors.description && (

                    <p className="text-red-500 text-sm mt-1">
                        {errors.description[0]}
                    </p>

                )}

            </div>


            {/* Status */}

            {isEdit && (

                <div>

                    <label className="block font-medium mb-1">
                        Status
                    </label>

                    <select
                        name="status"
                        value={form.status}
                        onChange={handleChange}
                        className="w-full border rounded-lg px-3 py-2"
                    >

                        <option value="1">
                            Active
                        </option>

                        <option value="0">
                            Inactive
                        </option>

                    </select>

                </div>

            )}


            {/* Buttons */}

            <div className="flex gap-3">

                <button
                    type="submit"
                    disabled={loading}
                    className="bg-blue-600 text-white px-6 py-2 rounded-lg disabled:opacity-50"
                >
                    {loading
                        ? "Saving..."
                        : isEdit
                            ? "Update Designation"
                            : "Create Designation"}
                </button>

                <button
                    type="button"
                    onClick={() =>
                        navigate("/designations")
                    }
                    className="bg-gray-200 px-6 py-2 rounded-lg"
                >
                    Cancel
                </button>

            </div>

        </form>

    );
}