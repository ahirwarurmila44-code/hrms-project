import { useState } from "react";
import { useAuth } from "../../context/AuthContext";

const LoginForm = () => {
    const { login } = useAuth();

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const [errors, setErrors] = useState({});
    const [serverError, setServerError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });

        setErrors({
            ...errors,
            [e.target.name]: "",
        });

        setServerError("");
    };

    const validate = () => {
        const newErrors = {};

        if (!formData.email.trim()) {
            newErrors.email = "Email is required";
        }

        if (!formData.password.trim()) {
            newErrors.password = "Password is required";
        }

        return newErrors;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const validationErrors = validate();

        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        try {
            setLoading(true);

            await login(formData);

        } catch (error) {

            if (error.response?.status === 422) {
                setErrors(error.response.data.errors || {});
            } else if (error.response?.status === 401) {
                setServerError("Invalid email or password.");
            } else {
                setServerError("Something went wrong.");
            }

        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit}>

            {serverError && (
                <div className="alert alert-danger">
                    {serverError}
                </div>
            )}

            <div className="mb-3">
                <label className="form-label">
                    Email
                </label>

                <input
                    type="email"
                    name="email"
                    className={`form-control ${errors.email ? "is-invalid" : ""}`}
                    value={formData.email}
                    onChange={handleChange}
                />

                {errors.email && (
                    <div className="invalid-feedback">
                        {errors.email}
                    </div>
                )}
            </div>

            <div className="mb-3">
                <label className="form-label">
                    Password
                </label>

                <input
                    type="password"
                    name="password"
                    className={`form-control ${errors.password ? "is-invalid" : ""}`}
                    value={formData.password}
                    onChange={handleChange}
                />

                {errors.password && (
                    <div className="invalid-feedback">
                        {errors.password}
                    </div>
                )}
            </div>

            <button
                type="submit"
                className="btn btn-primary w-100"
                disabled={loading}
            >
                {loading ? "Signing In..." : "Login"}
            </button>

        </form>
    );
};

export default LoginForm;