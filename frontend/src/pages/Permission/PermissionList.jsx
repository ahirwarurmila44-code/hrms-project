import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/api";

const PermissionList = () => {
  const [permissions, setPermissions] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchPermissions = async () => {
    try {
      const response = await api.get("/permissions");

      setPermissions(response.data.data || response.data);
    } catch (error) {
      console.error(error);

      alert(error.response?.data?.message || "Failed to load permissions.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPermissions();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this permission?")) {
      return;
    }

    try {
      await api.delete(`/permissions/${id}`);

      setPermissions((prev) =>
        prev.filter((permission) => permission.id !== id),
      );
    } catch (error) {
      console.error(error);

      alert(error.response?.data?.message || "Failed to delete permission.");
    }
  };

  if (loading) {
    return <div className="p-6">Loading permissions...</div>;
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Permissions</h1>

          <p className="text-gray-500">Manage application permissions</p>
        </div>

        <Link
          to="/permissions/create"
          className="px-4 py-2 text-white bg-blue-600 rounded"
        >
          + Create Permission
        </Link>
      </div>

      <div className="overflow-x-auto bg-white rounded shadow">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="px-4 py-3 border">#</th>
              <th className="px-4 py-3 border">Name</th>
              <th className="px-4 py-3 border">Slug</th>
              <th className="px-4 py-3 border">Description</th>
              <th className="px-4 py-3 border">Actions</th>
            </tr>
          </thead>

          <tbody>
            {permissions.map((permission, index) => (
              <tr key={permission.id}>
                <td className="px-4 py-3 border">{index + 1}</td>

                <td className="px-4 py-3 border">{permission.name}</td>

                <td className="px-4 py-3 border">{permission.slug}</td>

                <td className="px-4 py-3 border">
                  {permission.description || "-"}
                </td>

                <td className="px-4 py-3 border">
                  <div className="flex gap-2">
                    <Link
                      to={`/permissions/${permission.id}`}
                      className="px-3 py-1 text-white bg-gray-600 rounded"
                    >
                      View
                    </Link>

                    <Link
                      to={`/permissions/${permission.id}/edit`}
                      className="px-3 py-1 text-white bg-yellow-500 rounded"
                    >
                      Edit
                    </Link>

                    <button
                      onClick={() => handleDelete(permission.id)}
                      className="px-3 py-1 text-white bg-red-600 rounded"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {permissions.length === 0 && (
              <tr>
                <td colSpan="5" className="p-6 text-center">
                  No permissions found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PermissionList;
