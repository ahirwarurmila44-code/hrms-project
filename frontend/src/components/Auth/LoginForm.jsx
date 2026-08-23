import { useState } from "react";
import { useAuth } from "../../hooks/useAuth";

const LoginForm = () => {
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

<<<<<<< HEAD
    
    const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
        setErrors(validationErrors);
        return;
    }

    try {
        setLoading(true);
        setServerError("");

        // Get CSRF Cookie FIRST
        // await api.get("/sanctum/csrf-cookie");
         await api.get(
            "http://127.0.0.1:8000/sanctum/csrf-cookie",
            {
                withCredentials: true,
            }
        );

        // Then Login
        await login(formData);

    } catch (error) {
        console.error(error);

        if (error.response) {
            switch (error.response.status) {
                case 401:
                    setServerError("Invalid email or password.");
                    break;

                case 419:
                    setServerError("CSRF Token Mismatch.");
                    break;

                case 422:
                    setErrors(error.response.data.errors || {});
                    setServerError(error.response.data.message);
                    break;

                case 500:
                    setServerError("Internal Server Error.");
                    break;

                default:
                    setServerError(error.response.data.message || "Something went wrong.");
            }
        } else {
            setServerError("Unable to connect to Laravel server.");
        }
    } finally {
        setLoading(false);
    }
};
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
=======
  const [loading, setLoading] = useState(false);
>>>>>>> origin/main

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

      await login(formData.email, formData.password);
    } catch (error) {
      setError(error.response?.data?.message || "Login failed.");
    } finally {
      setLoading(false);
    }
  };

<<<<<<< HEAD
    // const handleSubmit = async (e) => {
    //     e.preventDefault();
    //     // await api.get('/sanctum/csrf-cookie');
    //     await axios.get(
    //         "http://127.0.0.1:8000/sanctum/csrf-cookie",
    //         {
    //             withCredentials: true,
    //         }
    //     );
    //     const validationErrors = validate();

    //     if (Object.keys(validationErrors).length > 0) {
    //         setErrors(validationErrors);
    //         return;
    //     }

    //     try {
    //         setLoading(true);

    //         await login(formData);

    //     } catch (error) {
    //         console.log("Full Error:", error);

    //         if (error.response) {
    //             console.log("Status:", error.response.status);
    //             console.log("Data:", error.response.data);

    //             if (error.response.status === 422) {
    //                 setErrors(error.response.data.errors || {});
    //                 setServerError(error.response.data.message || "Validation failed.");
    //             } else if (error.response.status === 401) {
    //                 setServerError("Invalid email or password.");
    //             } else if (error.response.status === 419) {
    //                 setServerError("CSRF token mismatch.");
    //             } else if (error.response.status === 500) {
    //                 setServerError(error.response.data.message || "Server error.");
    //             } else {
    //                 setServerError(`Error ${error.response.status}`);
    //             }
    //         } else if (error.request) {
    //             setServerError("Laravel server is not responding.");
    //         } else {
    //             setServerError(error.message);
    //         }
    //     } finally {
    //         setLoading(false);
    //     }
    // };

    // const handleSubmit = async (e) => {
    //     e.preventDefault();

    //     const validationErrors = validate();

    //     if (Object.keys(validationErrors).length > 0) {
    //         setErrors(validationErrors);
    //         return;
    //     }

    //     try {
    //         setLoading(true);

    //         await login(formData);

    //     } catch (error) {

    //     } finally {
    //         setLoading(false);
    //     }
    // };
    return (

        <>
        <h2 className="text-4xl font-bold text-center">

                Agent Login

            </h2>

            <p className="mt-3 text-center text-gray-500">

                Enter your credentials to continue

            </p>
     <br/>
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
                    className={`form-control ${errors.email ? "is-invalid" : ""}  w-full rounded-xl border border-gray-200 px-5 py-4 outline-none transition focus:border-amber-400` }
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
                    className={`form-control ${errors.password ? "is-invalid" : ""} w-full rounded-xl border border-gray-200 px-5 py-4 outline-none transition focus:border-amber-400`}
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
                className="btn btn-primary w-100 mt-6 h-14 w-full rounded-xl bg-[#FFC979] font-semibold transition hover:bg-amber-400"
                disabled={loading}
            >
                {loading ? "Signing In..." : "Login"}
            </button>

            <div className="my-8 flex items-center">

                <div className="h-px flex-1 bg-gray-200"></div>

                <span className="mx-4 text-gray-400">

                    OR

                </span>

                <div className="h-px flex-1 bg-gray-200"></div>

            </div>

            <div className="grid grid-cols-3 gap-3">

                <button className="flex h-12 items-center justify-center rounded-xl border hover:bg-gray-50">

                    <FaGoogle />

                </button>

                <button className="flex h-12 items-center justify-center rounded-xl border hover:bg-gray-50">

                    <FaApple />

                </button>

                <button className="flex h-12 items-center justify-center rounded-xl border hover:bg-gray-50">

                    <FaFacebookF />

                </button>

            </div>

            <p className="mt-8 text-center text-gray-500">

                Don't have an account?

                <span className="ml-2 cursor-pointer font-semibold text-amber-500">

                    Register

                </span>

            </p>

        </form>
           </>
    );
=======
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
>>>>>>> origin/main
};

export default LoginForm;
