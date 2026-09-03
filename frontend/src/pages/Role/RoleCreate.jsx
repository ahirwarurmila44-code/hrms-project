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
  const [permissionsLoading, setPermissionsLoading] = useState(true);
  const [errors, setErrors] = useState({});

  /*
  |--------------------------------------------------------------------------
  | Fetch Permissions
  |--------------------------------------------------------------------------
  */

  useEffect(() => {
    const fetchPermissions = async () => {
      try {
        setPermissionsLoading(true);

        const response = await api.get("/permissions");

        console.log("Permissions API response:", response.data);

        const data =
          response?.data?.data?.data ||
          response?.data?.data ||
          response?.data ||
          [];

        setPermissions(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Failed to load permissions:", error);

        setPermissions([]);
      } finally {
        setPermissionsLoading(false);
      }
    };

    fetchPermissions();
  }, []);

  /*
  |--------------------------------------------------------------------------
  | Handle Input Change
  |--------------------------------------------------------------------------
  */

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  /*
  |--------------------------------------------------------------------------
  | Handle Permission Checkbox
  |--------------------------------------------------------------------------
  */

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

  /*
  |--------------------------------------------------------------------------
  | Submit
  |--------------------------------------------------------------------------
  */

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setErrors({});

    try {
      await api.post("/roles", {
        name: formData.name,
        slug: formData.slug,
        description: formData.description,
        permission_ids: formData.permission_ids,
      });

      navigate("/roles");
    } catch (error) {
      console.error(error);

      if (error.response?.status === 422) {
        setErrors(error.response.data.errors || {});
      } else {
        alert(
          error.response?.data?.message ||
            "Failed to create role."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  /*
  |--------------------------------------------------------------------------
  | UI
  |--------------------------------------------------------------------------
  */

  return (
    <div className="p-6">
      <h1 className="mb-6 text-2xl font-bold">
        Create Role
      </h1>

      <form
        onSubmit={handleSubmit}
        className="max-w-4xl p-6 bg-white rounded shadow"
      >
        {/* =================================================
                    ROLE INFORMATION
            ================================================= */}

        <div className="grid gap-5 md:grid-cols-2">

          {/* Role Name */}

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
              placeholder="HR Manager"
            />

            {errors.name && (
              <p className="mt-1 text-sm text-red-600">
                {errors.name[0]}
              </p>
            )}
          </div>

          {/* Slug */}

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
              placeholder="hr_manager"
            />

            {errors.slug && (
              <p className="mt-1 text-sm text-red-600">
                {errors.slug[0]}
              </p>
            )}
          </div>

          {/* Description */}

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
              placeholder="Describe the role..."
            />

            {errors.description && (
              <p className="mt-1 text-sm text-red-600">
                {errors.description[0]}
              </p>
            )}
          </div>

        </div>

        {/* =================================================
                    PERMISSIONS
            ================================================= */}

        <div className="mt-6">
          <h2 className="mb-3 text-lg font-semibold">
            Permissions
          </h2>

          {permissionsLoading ? (
            <p className="text-sm text-gray-500">
              Loading permissions...
            </p>
          ) : permissions.length > 0 ? (
            <div className="grid gap-3 md:grid-cols-3">

              {permissions.map((permission) => {
                const permissionId = Number(permission.id);

                return (
                  <label
                    key={permissionId}
                    className="flex items-center gap-2 p-3 border rounded cursor-pointer"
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

                    <span>
                      {permission.name}
                    </span>
                  </label>
                );
              })}

            </div>
          ) : (
            <p className="p-4 text-sm text-gray-500 border rounded">
              No permissions found.
            </p>
          )}

          {errors.permission_ids && (
            <p className="mt-2 text-sm text-red-600">
              {errors.permission_ids[0]}
            </p>
          )}
        </div>

        {/* =================================================
                    ACTIONS
            ================================================= */}

        <div className="flex gap-3 mt-6">

          <button
            type="submit"
            disabled={loading}
            className="px-5 py-2 text-white bg-blue-600 rounded disabled:opacity-50"
          >
            {loading
              ? "Creating..."
              : "Create Role"}
          </button>

          <Link
            to="/roles"
            className="px-5 py-2 bg-gray-200 rounded"
          >
            Cancel
          </Link>

        </div>
      </form>
    </div>
  );
};

export default RoleCreate;