import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../../api/api";

const UserView = () => {
  const { id } = useParams();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await api.get(`/users/${id}`);

        setUser(response.data.data || response.data);
      } catch (error) {
        console.error(error);

        alert(error.response?.data?.message || "Failed to load user.");
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [id]);

  if (loading) {
    return <div className="p-6">Loading user...</div>;
  }

  if (!user) {
    return <div className="p-6">User not found.</div>;
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">User Details</h1>

          <p className="text-gray-500">View user information</p>
        </div>

        <Link
          to={`/users/${user.id}/edit`}
          className="px-4 py-2 text-white bg-blue-600 rounded"
        >
          Edit User
        </Link>
      </div>

      <div className="max-w-3xl overflow-hidden bg-white rounded shadow">
        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="p-4 border">
            <strong>Name</strong>
            <p>{user.name}</p>
          </div>

          <div className="p-4 border">
            <strong>Email</strong>
            <p>{user.email}</p>
          </div>

          <div className="p-4 border">
            <strong>Role</strong>
            <p>{user.role?.name || "-"}</p>
          </div>

          <div className="p-4 border">
            <strong>Status</strong>
            <p>{user.is_active ? "Active" : "Inactive"}</p>
          </div>

          <div className="p-4 border">
            <strong>Created At</strong>
            <p>
              {user.created_at
                ? new Date(user.created_at).toLocaleString()
                : "-"}
            </p>
          </div>

          <div className="p-4 border">
            <strong>Updated At</strong>
            <p>
              {user.updated_at
                ? new Date(user.updated_at).toLocaleString()
                : "-"}
            </p>
          </div>
        </div>
      </div>

      <Link
        to="/users"
        className="inline-block mt-5 px-4 py-2 bg-gray-200 rounded"
      >
        Back to Users
      </Link>
    </div>
  );
};

export default UserView;
