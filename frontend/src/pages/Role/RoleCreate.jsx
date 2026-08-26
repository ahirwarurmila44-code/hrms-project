import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../api/api";

const RoleCreate = () => {
  const navigate = useNavigate();

  const [permissions, setPermissions] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    description: "",
    permission_ids: [],
  });

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const fetchPermissions = async () => {
      try {
        const response = await api.get("/permissions");

        setPermissions(response.data.data || response.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchPermissions();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handlePermissionChange = (permissionId) => {
    setFormData((prev) => {
      const exists = prev.permission_ids.includes(permissionId);

      return {
        ...prev,
        permission_ids: exists
          ? prev.permission_ids.filter((id) => id !== permissionId)
          : [...prev.permission_ids, permissionId],
      };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setErrors({});

    try {
      await api.post("/roles", formData);

      navigate("/roles");
    } catch (error) {
      console.error(error);

      if (error.response?.status === 422) {
        setErrors(error.response.data.errors || {});
      } else {
        alert(error.response?.data?.message || "Failed to create role.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6">
      <h1 className="mb-6 text-2xl font-bold">Create Role</h1>

      <form
        onSubmit={handleSubmit}
        className="max-w-4xl p-6 bg-white rounded shadow"
      >
        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <label className="block mb-1 font-medium">Role Name</label>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-3 py-2 border rounded"
              placeholder="HR Manager"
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
              placeholder="hr_manager"
            />

            {errors.slug && (
              <p className="text-sm text-red-600">{errors.slug[0]}</p>
            )}
          </div>

          <div className="md:col-span-2">
            <label className="block mb-1 font-medium">Description</label>

            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="3"
              className="w-full px-3 py-2 border rounded"
            />
          </div>
        </div>

        <div className="mt-6">
          <h2 className="mb-3 text-lg font-semibold">Permissions</h2>

          <div className="grid gap-3 md:grid-cols-3">
            {permissions.map((permission) => (
              <label
                key={permission.id}
                className="flex items-center gap-2 p-3 border rounded"
              >
                <input
                  type="checkbox"
                  checked={formData.permission_ids.includes(permission.id)}
                  onChange={() => handlePermissionChange(permission.id)}
                />

                <span>{permission.name}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <button
            type="submit"
            disabled={loading}
            className="px-5 py-2 text-white bg-blue-600 rounded"
          >
            {loading ? "Creating..." : "Create Role"}
          </button>

          <Link to="/roles" className="px-5 py-2 bg-gray-200 rounded">
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
};

export default RoleCreate;
