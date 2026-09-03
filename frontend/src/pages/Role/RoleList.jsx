import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  Eye,
  Pencil,
  Plus,
  ShieldCheck,
  Trash2,
} from "lucide-react";

import api from "../../api/api";
import DataTable from "../../components/Commonn/Table";

const RoleList = () => {

  /*
  |--------------------------------------------------------------------------
  | State
  |--------------------------------------------------------------------------
  */

  const [roles, setRoles] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState(null);

  const [search, setSearch] = useState("");

  const [page, setPage] = useState(1);

  /*
  |--------------------------------------------------------------------------
  | Fetch Roles
  |--------------------------------------------------------------------------
  */

  const fetchRoles = async () => {

    try {

      setLoading(true);
      setError(null);

      const response = await api.get("/roles", {
        params: {
          search,
          page,
        },
      });

      const data =
        response?.data || response;

      /*
       * Supports:
       *
       * response.data.data
       *
       * OR
       *
       * response.data
       */

      setRoles(
        Array.isArray(data?.data)
          ? data.data
          : Array.isArray(data)
            ? data
            : []
      );

    } catch (error) {

      console.error(
        "Failed to load roles:",
        error
      );

      const message =
        error?.response?.data?.message ||
        "Failed to load roles.";

      setError(message);

    } finally {

      setLoading(false);

    }

  };

  /*
  |--------------------------------------------------------------------------
  | Initial Load
  |--------------------------------------------------------------------------
  */

  useEffect(() => {

    fetchRoles();

  }, [page]);

  /*
  |--------------------------------------------------------------------------
  | Search
  |--------------------------------------------------------------------------
  */

  const handleSearch = (
    value,
    submit = false
  ) => {

    setSearch(value);
    setPage(1);

    /*
     * Execute API search when Enter is pressed.
     */

    if (submit) {

      fetchRoles();

    }

  };

  /*
  |--------------------------------------------------------------------------
  | Refresh
  |--------------------------------------------------------------------------
  */

  const handleRefresh = () => {

    fetchRoles();

  };

  /*
  |--------------------------------------------------------------------------
  | Delete
  |--------------------------------------------------------------------------
  */

  const handleDelete = async (
    id
  ) => {

    const confirmed =
      window.confirm(
        "Are you sure you want to delete this role?"
      );

    if (!confirmed) {
      return;
    }

    try {

      await api.delete(
        `/roles/${id}`
      );

      /*
       * Remove deleted role
       * immediately from UI.
       */

      setRoles(
        (previous) =>
          previous.filter(
            (role) =>
              role.id !== id
          )
      );

    } catch (error) {

      console.error(
        "Failed to delete role:",
        error
      );

      alert(
        error?.response?.data?.message ||
          "Failed to delete role."
      );

    }

  };

  /*
  |--------------------------------------------------------------------------
  | Table Columns
  |--------------------------------------------------------------------------
  */

  const columns = [

    /*
    |--------------------------------------------------------------------------
    | #
    |--------------------------------------------------------------------------
    */

    {
      key: "id",
      label: "#",

      render: (
        role,
        index
      ) => (
        <span className="text-xs font-medium text-slate-400">
          {index + 1}
        </span>
      ),
    },

    /*
    |--------------------------------------------------------------------------
    | Role Name
    |--------------------------------------------------------------------------
    */

    {
      key: "name",
      label: "Role",
      sortable: true,

      render: (role) => (

        <div className="flex items-center gap-3">

          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600">

            <ShieldCheck
              size={19}
            />

          </div>

          <div>

            <div className="font-semibold text-slate-800">
              {role.name}
            </div>

            <div className="mt-0.5 text-xs text-slate-400">
              Role #{role.id}
            </div>

          </div>

        </div>

      ),
    },

    /*
    |--------------------------------------------------------------------------
    | Slug
    |--------------------------------------------------------------------------
    */

    {
      key: "slug",
      label: "Slug",

      render: (role) => (

        <span className="inline-flex rounded-lg bg-slate-100 px-3 py-1.5 font-mono text-xs text-slate-600">

          {role.slug || "-"}

        </span>

      ),
    },

    /*
    |--------------------------------------------------------------------------
    | Permissions
    |--------------------------------------------------------------------------
    */

    {
      key: "permissions",
      label: "Permissions",

      render: (role) => {

        const count =
          Array.isArray(
            role.permissions
          )
            ? role.permissions.length
            : 0;

        return (

          <div className="flex items-center gap-2">

            <span className="inline-flex min-w-8 items-center justify-center rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700">

              {count}

            </span>

            <span className="text-xs text-slate-500">

              {count === 1
                ? "permission"
                : "permissions"}

            </span>

          </div>

        );

      },
    },

    /*
    |--------------------------------------------------------------------------
    | Actions
    |--------------------------------------------------------------------------
    */

    {
      key: "actions",
      label: "Actions",

      headerClassName:
        "text-right",

      cellClassName:
        "text-right",

      render: (role) => (

        <div className="flex justify-end gap-1">

          {/* View */}

          <Link
            to={`/roles/${role.id}`}
            title="View role"
            className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
          >

            <Eye size={17} />

          </Link>

          {/* Edit */}

          <Link
            to={`/roles/${role.id}/edit`}
            title="Edit role"
            className="rounded-lg p-2 text-blue-600 transition hover:bg-blue-50"
          >

            <Pencil size={17} />

          </Link>

          {/* Delete */}

          <button
            type="button"
            onClick={() =>
              handleDelete(
                role.id
              )
            }
            title="Delete role"
            className="rounded-lg p-2 text-red-600 transition hover:bg-red-50"
          >

            <Trash2 size={17} />

          </button>

        </div>

      ),
    },

  ];

  /*
  |--------------------------------------------------------------------------
  | Render
  |--------------------------------------------------------------------------
  */

  return (

    <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">

      <div className="mx-auto max-w-7xl">

        {/* ============================================================
            PAGE HEADER
        ============================================================ */}

        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

          <div>

            <div className="flex items-center gap-3">

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-violet-600">

                <ShieldCheck
                  size={22}
                />

              </div>

              <div>

                <h1 className="text-2xl font-bold tracking-tight text-slate-800">
                  Roles
                </h1>

                <p className="mt-0.5 text-sm text-slate-500">
                  Manage user roles and system access.
                </p>

              </div>

            </div>

          </div>

          {/* Create Role */}

          <Link
            to="/roles/create"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800"
          >

            <Plus size={18} />

            Create Role

          </Link>

        </div>


        {/* ============================================================
            TABLE
        ============================================================ */}

        <DataTable

          data={roles}

          columns={columns}

          rowKey="id"

          loading={loading}

          error={error}

          /*
           * Search
           */

          searchable

          search={search}

          onSearch={handleSearch}

          searchPlaceholder="Search roles..."

          /*
           * Sorting
           *
           * Enable when backend supports
           * sort + direction.
           */

          sortable={false}

          /*
           * Pagination
           *
           * Your current /roles API does not
           * appear to return Laravel pagination.
           *
           * So pagination is intentionally
           * not enabled here.
           */

          page={page}

          onPageChange={setPage}

          /*
           * Refresh
           */

          refreshable

          onRefresh={handleRefresh}

          /*
           * Empty state
           */

          emptyMessage="No roles found."

        />

      </div>

    </div>

  );
};

export default RoleList;
