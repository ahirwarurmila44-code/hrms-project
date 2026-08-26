import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/api";

const RoleList = () => {
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchRoles = async () => {
    try {
      const response = await api.get("/roles");

      setRoles(response.data.data || response.data);
    } catch (error) {
      console.error(error);

      alert(error.response?.data?.message || "Failed to load roles.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRoles();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this role?")) {
      return;
    }

    try {
      await api.delete(`/roles/${id}`);

      setRoles((prev) => prev.filter((role) => role.id !== id));
    } catch (error) {
      console.error(error);

      alert(error.response?.data?.message || "Failed to delete role.");
    }
  };

  if (loading) {
    return <div className="p-6">Loading roles...</div>;
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Roles</h1>

          <p className="text-gray-500">Manage user roles</p>
        </div>

        <Link
          to="/roles/create"
          className="px-4 py-2 text-white bg-blue-600 rounded"
        >
          + Create Role
        </Link>
      </div>

      <div className="overflow-x-auto bg-white rounded shadow">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="px-4 py-3 border">#</th>
              <th className="px-4 py-3 border">Name</th>
              <th className="px-4 py-3 border">Slug</th>
              <th className="px-4 py-3 border">Permissions</th>
              <th className="px-4 py-3 border">Actions</th>
            </tr>
          </thead>

          <tbody>
            {roles.map((role, index) => (
              <tr key={role.id}>
                <td className="px-4 py-3 border">{index + 1}</td>

                <td className="px-4 py-3 border">{role.name}</td>

                <td className="px-4 py-3 border">{role.slug}</td>

                <td className="px-4 py-3 border">
                  {role.permissions?.length || 0}
                </td>

                <td className="px-4 py-3 border">
                  <div className="flex gap-2">
                    <Link
                      to={`/roles/${role.id}`}
                      className="px-3 py-1 text-white bg-gray-600 rounded"
                    >
                      View
                    </Link>

                    <Link
                      to={`/roles/${role.id}/edit`}
                      className="px-3 py-1 text-white bg-yellow-500 rounded"
                    >
                      Edit
                    </Link>

                    <button
                      onClick={() => handleDelete(role.id)}
                      className="px-3 py-1 text-white bg-red-600 rounded"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {roles.length === 0 && (
              <tr>
                <td colSpan="5" className="p-6 text-center">
                  No roles found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RoleList;
