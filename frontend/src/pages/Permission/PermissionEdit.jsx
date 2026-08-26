import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import api from "../../api/api";

const PermissionEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    description: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const fetchPermission = async () => {
      try {
        const response = await api.get(`/permissions/${id}`);

        const permission = response.data.data || response.data;

        setFormData({
          name: permission.name || "",
          slug: permission.slug || "",
          description: permission.description || "",
        });
      } catch (error) {
        console.error(error);

        alert(error.response?.data?.message || "Failed to load permission.");
      } finally {
        setLoading(false);
      }
    };

    fetchPermission();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSaving(true);
    setErrors({});

    try {
      await api.put(`/permissions/${id}`, formData);

      navigate(`/permissions/${id}`);
    } catch (error) {
      console.error(error);

      if (error.response?.status === 422) {
        setErrors(error.response.data.errors || {});
      } else {
        alert(error.response?.data?.message || "Failed to update permission.");
      }
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="p-6">Loading permission...</div>;
  }

  return (
    <div className="p-6">
      <h1 className="mb-6 text-2xl font-bold">Edit Permission</h1>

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
            />

            {errors.description && (
              <p className="text-sm text-red-600">{errors.description[0]}</p>
            )}
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <button
            type="submit"
            disabled={saving}
            className="px-5 py-2 text-white bg-blue-600 rounded"
          >
            {saving ? "Updating..." : "Update Permission"}
          </button>

          <Link
            to={`/permissions/${id}`}
            className="px-5 py-2 bg-gray-200 rounded"
          >
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
};

export default PermissionEdit;
