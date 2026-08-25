import { useState } from "react";
// import { useAuth } from "../../hooks/useAuth";
import { useAuth } from "../../context/AuthContext";
const LoginForm = () => {
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");

    try {
      setLoading(true);

    await login({
      email: formData.email,
      password: formData.password,
    });
    } catch (error) {
      setError(error.response?.data?.message || "Login failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h1 className="text-2xl font-bold">HRMS Login</h1>

      {error && (
        <div className="rounded bg-red-100 p-3 text-red-600">{error}</div>
      )}

      <input
        type="email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        autoComplete="email"
        placeholder="Email"
        className="w-full rounded border p-3"
        required
      />

      <input
        type="password"
        name="password"
        value={formData.password}
        onChange={handleChange}
        autoComplete="current-password"
        placeholder="Password"
        className="w-full rounded border p-3"
        required
      />

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded bg-blue-600 p-3 text-white"
      >
        {loading ? "Signing in..." : "Login"}
      </button>
    </form>
  );
};

export default LoginForm;
