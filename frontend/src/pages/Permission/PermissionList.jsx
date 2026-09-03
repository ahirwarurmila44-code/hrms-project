import { useEffect, useMemo, useState } from "react";
import {
  Plus,
  Eye,
  Pencil,
  Trash2,
} from "lucide-react";

import { Link } from "react-router-dom";

import DataTable from "../../components/Commonn/Table";
import api from "../../api/api";

const PermissionList = () => {
  const [permissions, setPermissions] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [params, setParams] = useState({
    page: 1,
    per_page: 10,
  });

  const [pagination, setPagination] = useState({
    current_page: 1,
    last_page: 1,
    total: 0,
    per_page: 10,
    from: 0,
    to: 0,
  });

  const fetchPermissions = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/permissions", {
        params: {
          page: params.page,
          per_page: params.per_page,
        },
      });

      console.log("Permissions API response:", response.data);

      const paginator = response.data?.data;

      if (Array.isArray(paginator?.data)) {
        setPermissions(paginator.data);

        setPagination({
          current_page: paginator.current_page ?? 1,
          last_page: paginator.last_page ?? 1,
          total: paginator.total ?? 0,
          per_page: paginator.per_page ?? params.per_page,
          from: paginator.from ?? 0,
          to: paginator.to ?? 0,
        });
      } else {
        setPermissions([]);

        setPagination({
          current_page: 1,
          last_page: 1,
          total: 0,
          per_page: params.per_page,
          from: 0,
          to: 0,
        });
      }
    } catch (err) {
      console.error("Permission fetch error:", err);

      setPermissions([]);

      setError(
        err.response?.data?.message ||
          "Failed to load permissions.",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPermissions();
  }, [params.page, params.per_page]);

  const handlePageChange = (page) => {
    setParams((prev) => ({
      ...prev,
      page,
    }));
  };

  const handlePerPageChange = (perPage) => {
    setParams((prev) => ({
      ...prev,
      page: 1,
      per_page: Number(perPage),
    }));
  };

  const handleDelete = async (permission) => {
    if (!permission?.id) {
      return;
    }

    const confirmed = window.confirm(
      `Are you sure you want to delete "${permission.name}"?`,
    );

    if (!confirmed) {
      return;
    }

    try {
      await api.delete(`/permissions/${permission.id}`);

      /*
       * If the last item on the current page was deleted,
       * move back to the previous page.
       */
      if (
        permissions.length === 1 &&
        params.page > 1
      ) {
        setParams((prev) => ({
          ...prev,
          page: prev.page - 1,
        }));

        return;
      }

      await fetchPermissions();
    } catch (err) {
      console.error("Delete permission error:", err);

      alert(
        err.response?.data?.message ||
          "Failed to delete permission.",
      );
    }
  };

  const columns = useMemo(
    () => [
      {
        key: "id",
        label: "#",
        sortable: false,
        width: "70px",
        render: (permission, index) => (
          <span className="text-sm text-gray-500">
            {(pagination.current_page - 1) *
              pagination.per_page +
              index +
              1}
          </span>
        ),
      },

      {
        key: "name",
        label: "Name",
        sortable: false,
        render: (permission) => (
          <div>
            <p className="font-medium text-gray-800">
              {permission.name || "-"}
            </p>
          </div>
        ),
      },

      {
        key: "slug",
        label: "Slug",
        sortable: false,
        render: (permission) => (
          <span className="rounded bg-gray-100 px-2 py-1 text-xs text-gray-700">
            {permission.slug || "-"}
          </span>
        ),
      },

      {
        key: "module",
        label: "Module",
        sortable: false,
        render: (permission) => (
          <span className="text-sm text-gray-600">
            {permission.module || "-"}
          </span>
        ),
      },

      {
        key: "description",
        label: "Description",
        sortable: false,
        render: (permission) => (
          <span className="text-sm text-gray-600">
            {permission.description || "-"}
          </span>
        ),
      },

      {
        key: "actions",
        label: "Actions",
        sortable: false,
        render: (permission) => (
          <div
            className="flex items-center gap-2"
            onClick={(event) => event.stopPropagation()}
          >
            <Link
              to={`/permissions/${permission.id}`}
              className="inline-flex items-center gap-1 rounded-lg border px-3 py-2 text-xs font-medium text-gray-700 hover:bg-gray-50"
            >
              <Eye size={14} />
              View
            </Link>

            <Link
              to={`/permissions/${permission.id}/edit`}
              className="inline-flex items-center gap-1 rounded-lg border border-yellow-200 bg-yellow-50 px-3 py-2 text-xs font-medium text-yellow-700 hover:bg-yellow-100"
            >
              <Pencil size={14} />
              Edit
            </Link>

            <button
              type="button"
              onClick={() => handleDelete(permission)}
              className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-600 hover:bg-red-100"
            >
              <Trash2 size={14} />
              Delete
            </button>
          </div>
        ),
      },
    ],
    [
      pagination.current_page,
      pagination.per_page,
      permissions.length,
    ],
  );

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="mx-auto max-w-7xl">

        {/* Header */}

        <div className="mb-1 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">
              Permissions
            </h1>

          </div>

          <Link
            to="/permissions/create"
            className="inline-flex items-center gap-2 rounded-lg bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-800"
          >
            <Plus size={16} />
            Create Permission
          </Link>
        </div>

        {/* Error */}

        {error && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
            {error}
          </div>
        )}

        {/* Permission Table */}

        <DataTable
          data={permissions}
          columns={columns}
          rowKey="id"

          loading={loading}

          error={null}

          searchable={false}

          sortable={false}

          refreshable={true}
          onRefresh={fetchPermissions}

          pagination={pagination}

          page={params.page}
          perPage={params.per_page}

          onPageChange={handlePageChange}
          onPerPageChange={handlePerPageChange}

          perPageOptions={[10, 25, 50]}

          emptyMessage="No permissions found."

          // title="Permission List"
          // description="View and manage application permissions."
        />
      </div>
    </div>
  );
};

export default PermissionList;
