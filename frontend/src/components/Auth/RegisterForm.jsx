import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function RegisterForm() {

    const { register } = useAuth();

    const [loading, setLoading] = useState(false);

    const [errors, setErrors] = useState({});

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        password: "",
        password_confirmation: "",
    });

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });

        setErrors({
            ...errors,
            [e.target.name]: "",
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        setLoading(true);

        try {

            await register(formData);

        } catch (error) {

            if (error.response?.status === 422) {

                setErrors(error.response.data.errors);

            }

        } finally {

            setLoading(false);

        }

    };

    return (

        <form onSubmit={handleSubmit} className=" w-[300px]">

            <h2 className="text-center text-4xl font-bold">

                Create Account

            </h2>

            <p className="mt-1 text-center text-gray-500">

                Register your HRMS account

            </p>

            <div className=" width-full mt-3 space-y-3">

                {/* Name */}

                <div>

                    <input
                        name="name"
                        placeholder="Full Name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-gray-200 px-5 py-2 outline-none focus:border-amber-400"
                    />

                    <p className="mt-1 text-sm text-red-500">

                        {errors.name?.[0]}

                    </p>

                </div>

                {/* Email */}

                <div>

                    <input
                        type="email"
                        name="email"
                        placeholder="Email Address"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-gray-200 px-5 py-2 outline-none focus:border-amber-400"
                    />

                    <p className="mt-1 text-sm text-red-500">

                        {errors.email?.[0]}

                    </p>

                </div>

                {/* Phone */}

                <div>

                    <input
                        name="phone"
                        placeholder="Phone Number"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-gray-200 px-5 py-2 outline-none focus:border-amber-400"
                    />

                    <p className="mt-1 text-sm text-red-500">

                        {errors.phone?.[0]}

                    </p>

                </div>

                {/* Password */}

                <div>

                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={formData.password}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-gray-200 px-5 py-2 outline-none focus:border-amber-400"
                    />

                    <p className="mt-1 text-sm text-red-500">

                        {errors.password?.[0]}

                    </p>

                </div>

                {/* Confirm Password */}

                <div>

                    <input
                        type="password"
                        name="password_confirmation"
                        placeholder="Confirm Password"
                        value={formData.password_confirmation}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-gray-200 px-5 py-2 outline-none focus:border-amber-400"
                    />

                    <p className="mt-1 text-sm text-red-500">

                        {errors.password_confirmation?.[0]}

                    </p>

                </div>

            </div>

            <button
                type="submit"
                disabled={loading}
                className="mt-4 h-11 w-full rounded-xl bg-[#FFC978] font-semibold transition hover:bg-amber-400"
            >
                {loading ? "Creating Account..." : "Register"}
            </button>

            <div className="my-5 flex items-center">

                <div className="h-px flex-1 bg-gray-200"></div>

                <span className="mx-2 text-sm text-gray-400">

                    OR

                </span>

                <div className="h-px flex-1 bg-gray-200"></div>

            </div>

            <Link
                to="/login"
                className="block rounded-xl border py-2 text-center font-medium transition hover:bg-gray-50"
            >
                Already have an account? 
                <span className="mx-2 text-sm font-bold text-blue-900">
                    Sign In
                </span>
            </Link>

        </form>

    );

}