import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import api from "../../api/api";

const RoleEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [permissions, setPermissions] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    description: "",
    permission_ids: [],
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [roleResponse, permissionResponse] = await Promise.all([
          api.get(`/roles/${id}`),
          api.get("/permissions"),
        ]);

        // Keep your existing API response structure
        const role =
          roleResponse?.data?.data ||
          roleResponse?.data;

        const permissionsData =
          permissionResponse?.data?.data?.data ||
          permissionResponse?.data?.data ||
          permissionResponse?.data ||
          [];

        setPermissions(Array.isArray(permissionsData) ? permissionsData : []);

        // Populate existing role data
        setFormData({
          name: role?.name || "",
          slug: role?.slug || "",
          description: role?.description || "",

          // Convert IDs to Number so checkbox matching works
          permission_ids:
            role?.permissions?.map((permission) =>
              Number(permission.id)
            ) || [],
        });
      } catch (error) {
        console.error(error);

        alert(
          error.response?.data?.message ||
            "Failed to load role."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handlePermissionChange = (permissionId) => {
    const id = Number(permissionId);

    setFormData((prev) => {
      const exists = prev.permission_ids.includes(id);

      return {
        ...prev,
        permission_ids: exists
          ? prev.permission_ids.filter(
              (permission) => permission !== id
            )
          : [...prev.permission_ids, id],
      };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSaving(true);
    setErrors({});

    try {
      await api.put(`/roles/${id}`, {
        name: formData.name,
        slug: formData.slug,
        description: formData.description,
        permission_ids: formData.permission_ids,
      });

      navigate(`/roles/${id}`);
    } catch (error) {
      console.error(error);

      if (error.response?.status === 422) {
        setErrors(error.response.data.errors || {});
      } else {
        alert(
          error.response?.data?.message ||
            "Failed to update role."
        );
      }
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="p-6">Loading role...</div>;
  }

  return (
    <div className="p-6">
      <h1 className="mb-6 text-2xl font-bold">Edit Role</h1>

      <form
        onSubmit={handleSubmit}
        className="max-w-4xl p-6 bg-white rounded shadow"
      >
        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <label className="block mb-1 font-medium">
              Role Name
            </label>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-3 py-2 border rounded"
            />

            {errors.name && (
              <p className="text-sm text-red-600">
                {errors.name[0]}
              </p>
            )}
          </div>

          <div>
            <label className="block mb-1 font-medium">
              Slug
            </label>

            <input
              type="text"
              name="slug"
              value={formData.slug}
              onChange={handleChange}
              className="w-full px-3 py-2 border rounded"
            />

            {errors.slug && (
              <p className="text-sm text-red-600">
                {errors.slug[0]}
              </p>
            )}
          </div>

          <div className="md:col-span-2">
            <label className="block mb-1 font-medium">
              Description
            </label>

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
          <h2 className="mb-3 text-lg font-semibold">
            Permissions
          </h2>

          <div className="grid gap-3 md:grid-cols-3">
            {permissions.map((permission) => {
              const permissionId = Number(permission.id);

              return (
                <label
                  key={permissionId}
                  className="flex items-center gap-2 p-3 border rounded"
                >
                  <input
                    type="checkbox"
                    checked={formData.permission_ids.includes(
                      permissionId
                    )}
                    onChange={() =>
                      handlePermissionChange(permissionId)
                    }
                  />

                  <span>{permission.name}</span>
                </label>
              );
            })}
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <button
            type="submit"
            disabled={saving}
            className="px-5 py-2 text-white bg-blue-600 rounded"
          >
            {saving ? "Updating..." : "Update Role"}
          </button>

          <Link
            to={`/roles/${id}`}
            className="px-5 py-2 bg-gray-200 rounded"
          >
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
};

export default RoleEdit;