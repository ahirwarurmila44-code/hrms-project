import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import authService from "../../services/authService";

const RegisterForm = () => {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        password_confirmation: "",
    });

    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        setErrors({});

        try {

            setLoading(true);

            await authService.register(formData);

            navigate("/login");

        } catch (error) {

            if (error.response?.status === 422) {
                setErrors(error.response.data.errors);
            }

        } finally {

            setLoading(false);

        }

    };

    return (

        <form onSubmit={handleSubmit}>

            <div className="mb-3">
                <label>Name</label>

                <input
                    type="text"
                    name="name"
                    className="form-control"
                    value={formData.name}
                    onChange={handleChange}
                />

                <small className="text-danger">
                    {errors.name}
                </small>
            </div>

            <div className="mb-3">
                <label>Email</label>

                <input
                    type="email"
                    name="email"
                    className="form-control"
                    value={formData.email}
                    onChange={handleChange}
                />

                <small className="text-danger">
                    {errors.email}
                </small>
            </div>

            <div className="mb-3">
                <label>Password</label>

                <input
                    type="password"
                    name="password"
                    className="form-control"
                    value={formData.password}
                    onChange={handleChange}
                />

                <small className="text-danger">
                    {errors.password}
                </small>
            </div>

            <div className="mb-3">
                <label>Confirm Password</label>

                <input
                    type="password"
                    name="password_confirmation"
                    className="form-control"
                    value={formData.password_confirmation}
                    onChange={handleChange}
                />
            </div>

            <button
                className="btn btn-success w-100"
                disabled={loading}
            >
                {loading ? "Registering..." : "Register"}
            </button>

            <div className="text-center mt-3">
                <Link to="/login">
                    Already have an account?
                </Link>
            </div>

        </form>

    );

};

export default RegisterForm;