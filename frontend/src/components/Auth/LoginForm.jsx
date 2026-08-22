import { useState } from "react";
import { FaGoogle, FaApple, FaFacebookF } from "react-icons/fa";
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
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Remove field error when user starts typing
    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));

    setServerError("");
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.email.trim()) {
      newErrors.email = "Email is required.";
    }

    if (!formData.password.trim()) {
      newErrors.password = "Password is required.";
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setServerError("");
    setErrors({});

    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      setLoading(true);

      /*
       * IMPORTANT:
       * AuthContext.login() should accept:
       *
       * login(email, password)
       */
      await login(formData.email, formData.password);

      /*
       * Do NOT navigate here.
       *
       * AuthContext updates `user`.
       * Login.jsx detects `user` and redirects
       * to /dashboard.
       */
    } catch (error) {
      console.error("Login Error:", error);

      if (error.response) {
        console.log("Status:", error.response.status);
        console.log("Data:", error.response.data);

        switch (error.response.status) {
          case 422:
            setErrors(error.response.data.errors || {});

            setServerError(
              error.response.data.message ||
                "Please check the entered information.",
            );
            break;

          case 401:
            setServerError("Invalid email or password.");
            break;

          case 403:
            setServerError(
              error.response.data.message || "Your account is not active.",
            );
            break;

          case 419:
            setServerError("CSRF token mismatch.");
            break;

          case 500:
            setServerError(
              error.response.data.message || "Internal server error.",
            );
            break;

          default:
            setServerError(
              error.response.data.message || `Error ${error.response.status}`,
            );
        }
      } else if (error.request) {
        setServerError("Laravel server is not responding.");
      } else {
        setServerError(error.message || "Something went wrong.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Heading */}
      <h2 className="text-4xl font-bold text-center">Login Form</h2>
      <form onSubmit={handleSubmit} noValidate>
        {/* Server Error */}
        {serverError && (
          <div className="mb-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">
            {serverError}
          </div>
        )}

        {/* Email */}
        <div className="mb-4">
          <input
            id="email"
            type="email"
            name="email"
            autoComplete="email"
            value={formData.email}
            onChange={handleChange}
            disabled={loading}
            placeholder="Enter Email"
            className={`w-full rounded-xl border px-5 py-1 outline-none transition ${
              errors.email
                ? "border-red-500"
                : "border-gray-200 focus:border-amber-400"
            }`}
          />

          {errors.email && (
            <p className="mt-1 text-sm text-red-500">{errors.email}</p>
          )}
        </div>

        {/* Password */}
        <div className="mb-4">
          <input
            id="password"
            type="password"
            name="password"
            autoComplete="current-password"
            value={formData.password}
            onChange={handleChange}
            disabled={loading}
            placeholder="Enter Password"
            className={`w-full rounded-xl border px-5 py-1 outline-none transition ${
              errors.password
                ? "border-red-500"
                : "border-gray-200 focus:border-amber-400"
            }`}
          />

          {errors.password && (
            <p className="mt-1 text-sm text-red-500">{errors.password}</p>
          )}
        </div>

        {/* Login Button */}
        <button
          type="submit"
          disabled={loading}
          className="mt-6 h-10 w-full rounded-xl bg-[#FFC979] font-semibold transition hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Signing In..." : "Login"}
        </button>

        {/* Divider */}
        <div className="my-4 flex items-center">
          <div className="h-px flex-1 bg-gray-200" />

          <span className="mx-4 text-gray-400">OR</span>

          <div className="h-px flex-1 bg-gray-200" />
        </div>

        {/* Social Login */}
        <div className="mb-5 grid grid-cols-3 gap-3">
          <button
            type="button"
            className="flex h-7 items-center justify-center rounded-xl border hover:bg-gray-50"
          >
            <FaGoogle />
          </button>

          <button
            type="button"
            className="flex h-7 items-center justify-center rounded-xl border hover:bg-gray-50"
          >
            <FaApple />
          </button>

          <button
            type="button"
            className="flex h-7 items-center justify-center rounded-xl border hover:bg-gray-50"
          >
            <FaFacebookF />
          </button>
        </div>

        {/* Register */}
        <p className="mt-4 text-center text-gray-500">
          Don't have an account?
          <button
            type="button"
            className="ml-2 font-semibold text-amber-500 hover:text-amber-600"
            onClick={() => {
              // Later:
              // navigate("/register");
            }}
          >
            Register
          </button>
        </p>
      </form>
    </>
  );
};

export default LoginForm;
