import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../../api/api";

const RoleView = () => {
  const { id } = useParams();

  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRole = async () => {
      try {
        const response = await api.get(`/roles/${id}`);

        setRole(response.data.data || response.data);
      } catch (error) {
        console.error(error);

        alert(error.response?.data?.message || "Failed to load role.");
      } finally {
        setLoading(false);
      }
    };

    fetchRole();
  }, [id]);

  if (loading) {
    return <div className="p-6">Loading role...</div>;
  }

  if (!role) {
    return <div className="p-6">Role not found.</div>;
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Role Details</h1>

          <p className="text-gray-500">View role and permissions</p>
        </div>

        <Link
          to={`/roles/${role.id}/edit`}
          className="px-4 py-2 text-white bg-blue-600 rounded"
        >
          Edit Role
        </Link>
      </div>

      <div className="max-w-4xl p-6 bg-white rounded shadow">
        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <strong>Name</strong>
            <p>{role.name}</p>
          </div>

          <div>
            <strong>Slug</strong>
            <p>{role.slug}</p>
          </div>

          <div className="md:col-span-2">
            <strong>Description</strong>
            <p>{role.description || "-"}</p>
          </div>
        </div>

        <div className="mt-8">
          <h2 className="mb-4 text-lg font-semibold">Permissions</h2>

          <div className="flex flex-wrap gap-2">
            {role.permissions?.length > 0 ? (
              role.permissions.map((permission) => (
                <span
                  key={permission.id}
                  className="px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded"
                >
                  {permission.name}
                </span>
              ))
            ) : (
              <p className="text-gray-500">No permissions assigned.</p>
            )}
          </div>
        </div>
      </div>

      <Link
        to="/roles"
        className="inline-block mt-5 px-4 py-2 bg-gray-200 rounded"
      >
        Back to Roles
      </Link>
    </div>
  );
};

export default RoleView;
