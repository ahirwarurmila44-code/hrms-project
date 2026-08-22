import { useEffect, useState } from "react";
import { AuthContext } from "../../context/AuthContext";
import { useAuth } from "../../hooks/useAuth";
import authService from "../../services/authService";

const Profile = () => {
  const { user, loading: authLoading } = useAuth();

  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadProfile = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await authService.profile();

        setProfile(response?.user ?? response);
      } catch (error) {
        console.error("Profile loading error:", error);

        setError(error?.response?.data?.message || "Unable to load profile.");
      } finally {
        setLoading(false);
      }
    };

    if (!authLoading && user) {
      loadProfile();
    }
  }, [authLoading, user]);

  if (authLoading || loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <div className="text-gray-500">Loading profile...</div>
      </div>
    );
  }

  const currentUser = profile || user;

  if (!currentUser) {
    return (
      <div className="rounded-xl bg-red-50 p-6 text-red-600">
        User information is not available.
      </div>
    );
  }

  const permissions =
    currentUser.permissions || currentUser.role?.permissions || [];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-800">My Profile</h1>

          <p className="mt-1 text-gray-500">
            View your account and authorization information.
          </p>
        </div>

        {error && (
          <div className="mb-6 rounded-xl bg-red-50 p-4 text-sm text-red-600">
            {error}
          </div>
        )}

        {/* Profile Card */}
        <div className="overflow-hidden rounded-2xl bg-white shadow">
          {/* Profile Header */}
          <div className="border-b bg-gray-50 p-6">
            <div className="flex items-center gap-5">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-amber-100 text-3xl font-bold text-amber-600">
                {currentUser.name?.charAt(0)?.toUpperCase()}
              </div>

              <div>
                <h2 className="text-2xl font-semibold text-gray-800">
                  {currentUser.name || "User"}
                </h2>

                <p className="text-gray-500">{currentUser.email}</p>

                {currentUser.role && (
                  <span className="mt-2 inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
                    {currentUser.role.name || currentUser.role.slug}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Account Information */}
          <div className="p-6">
            <h3 className="mb-4 text-lg font-semibold text-gray-800">
              Account Information
            </h3>

            <div className="grid gap-5 md:grid-cols-2">
              <ProfileField label="Name" value={currentUser.name} />

              <ProfileField label="Email" value={currentUser.email} />

              <ProfileField label="Phone" value={currentUser.phone} />

              <ProfileField
                label="Role"
                value={
                  currentUser.role?.name || currentUser.role?.slug || "N/A"
                }
              />

              <ProfileField
                label="Account Status"
                value={currentUser.is_active ? "Active" : "Inactive"}
              />

              <ProfileField label="User ID" value={currentUser.id} />
            </div>
          </div>

          {/* Permissions */}
          <div className="border-t p-6">
            <h3 className="mb-4 text-lg font-semibold text-gray-800">
              Permissions
            </h3>

            {permissions.length === 0 ? (
              <p className="text-sm text-gray-500">No permissions assigned.</p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {permissions.map((permission, index) => {
                  const permissionName =
                    typeof permission === "string"
                      ? permission
                      : permission.slug;

                  return (
                    <span
                      key={permission.id || permissionName || index}
                      className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700"
                    >
                      {permissionName}
                    </span>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const ProfileField = ({ label, value }) => {
  return (
    <div>
      <label className="mb-1 block text-sm font-medium text-gray-500">
        {label}
      </label>

      <div className="rounded-lg border bg-gray-50 px-4 py-3 text-gray-800">
        {value || "N/A"}
      </div>
    </div>
  );
};

export default Profile;
