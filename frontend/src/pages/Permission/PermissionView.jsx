import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../../api/api";

const PermissionView = () => {
  const { id } = useParams();

  const [permission, setPermission] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPermission = async () => {
      try {
        const response = await api.get(`/permissions/${id}`);

        setPermission(response.data.data || response.data);
      } catch (error) {
        console.error(error);

        alert(error.response?.data?.message || "Failed to load permission.");
      } finally {
        setLoading(false);
      }
    };

    fetchPermission();
  }, [id]);

  if (loading) {
    return <div className="p-6">Loading permission...</div>;
  }

  if (!permission) {
    return <div className="p-6">Permission not found.</div>;
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Permission Details</h1>

          <p className="text-gray-500">View permission information</p>
        </div>

        <Link
          to={`/permissions/${permission.id}/edit`}
          className="px-4 py-2 text-white bg-blue-600 rounded"
        >
          Edit Permission
        </Link>
      </div>

      <div className="max-w-2xl p-6 bg-white rounded shadow">
        <div className="space-y-5">
          <div>
            <p className="text-sm text-gray-500">Name</p>

            <p className="font-medium">{permission.name}</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Slug</p>

            <p className="font-medium">{permission.slug}</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Description</p>

            <p className="font-medium">{permission.description || "-"}</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Created At</p>

            <p>
              {permission.created_at
                ? new Date(permission.created_at).toLocaleString()
                : "-"}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Updated At</p>

            <p>
              {permission.updated_at
                ? new Date(permission.updated_at).toLocaleString()
                : "-"}
            </p>
          </div>
        </div>
      </div>

      <Link
        to="/permissions"
        className="inline-block mt-5 px-4 py-2 bg-gray-200 rounded"
      >
        Back to Permissions
      </Link>
    </div>
  );
};

export default PermissionView;
