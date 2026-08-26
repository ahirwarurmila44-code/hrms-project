import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../api/api";

const PermissionCreate = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    description: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setErrors({});

    try {
      await api.post("/permissions", formData);

      navigate("/permissions");
    } catch (error) {
      console.error(error);

      if (error.response?.status === 422) {
        setErrors(error.response.data.errors || {});
      } else {
        alert(error.response?.data?.message || "Failed to create permission.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6">
      <h1 className="mb-6 text-2xl font-bold">Create Permission</h1>

      <form
        onSubmit={handleSubmit}
        className="max-w-2xl p-6 bg-white rounded shadow"
      >
        <div className="space-y-5">
          <div>
            <label className="block mb-1 font-medium">Permission Name</label>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-3 py-2 border rounded"
              placeholder="View Employees"
            />

            {errors.name && (
              <p className="text-sm text-red-600">{errors.name[0]}</p>
            )}
          </div>

          <div>
            <label className="block mb-1 font-medium">Slug</label>

            <input
              type="text"
              name="slug"
              value={formData.slug}
              onChange={handleChange}
              className="w-full px-3 py-2 border rounded"
              placeholder="employees.view"
            />

            {errors.slug && (
              <p className="text-sm text-red-600">{errors.slug[0]}</p>
            )}
          </div>

          <div>
            <label className="block mb-1 font-medium">Description</label>

            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="4"
              className="w-full px-3 py-2 border rounded"
              placeholder="Allows user to view employees."
            />

            {errors.description && (
              <p className="text-sm text-red-600">{errors.description[0]}</p>
            )}
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <button
            type="submit"
            disabled={loading}
            className="px-5 py-2 text-white bg-blue-600 rounded"
          >
            {loading ? "Creating..." : "Create Permission"}
          </button>

          <Link to="/permissions" className="px-5 py-2 bg-gray-200 rounded">
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
};

export default PermissionCreate;
