import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Eye,
  Pencil,
  Plus,
  Trash2,
  Users,
} from "lucide-react";

import userService from "../../services/userService";
import DataTable from "../../components/Commonn/Table";

const UserList = () => {
  const [users, setUsers] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState(null);

  const [search, setSearch] = useState("");

  const [pagination, setPagination] = useState({
    current_page: 1,
    last_page: 1,
    from: 0,
    to: 0,
    total: 0,
  });

  const [page, setPage] = useState(1);

  const [perPage, setPerPage] = useState(10);

  /*
  |--------------------------------------------------------------------------
  | Fetch Users
  |--------------------------------------------------------------------------
  */

  const fetchUsers = async (
    requestedPage = page,
    requestedSearch = search,
    requestedPerPage = perPage
  ) => {
    try {
      setLoading(true);
      setError(null);

      const response = await userService.getAll({
        search: requestedSearch,
        page: requestedPage,
        per_page: requestedPerPage,
      });

      const data =
        response?.data || response;

      setUsers(data?.data || []);

      setPagination({
        current_page:
          data?.current_page || 1,

        last_page:
          data?.last_page || 1,

        from:
          data?.from || 0,

        to:
          data?.to || 0,

        total:
          data?.total || 0,
      });

    } catch (error) {
      console.error(
        "Failed to load users:",
        error
      );

      setError(
        error?.response?.data?.message ||
          "Failed to load users."
      );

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
    fetchUsers(1);
  }, []);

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
     * Search only when Enter is pressed.
     */

    if (submit) {
      fetchUsers(1, value, perPage);
    }
  };

  /*
  |--------------------------------------------------------------------------
  | Refresh
  |--------------------------------------------------------------------------
  */

  const handleRefresh = () => {
    fetchUsers(
      page,
      search,
      perPage
    );
  };

  /*
  |--------------------------------------------------------------------------
  | Pagination
  |--------------------------------------------------------------------------
  */

  const handlePageChange = (
    newPage
  ) => {
    setPage(newPage);

    fetchUsers(
      newPage,
      search,
      perPage
    );
  };

  /*
  |--------------------------------------------------------------------------
  | Per Page
  |--------------------------------------------------------------------------
  */

  const handlePerPageChange = (
    value
  ) => {
    setPerPage(value);
    setPage(1);

    fetchUsers(
      1,
      search,
      value
    );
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
        "Are you sure you want to delete this user?"
      );

    if (!confirmed) {
      return;
    }

    try {
      await userService.delete(id);

      fetchUsers(
        page,
        search,
        perPage
      );

    } catch (error) {
      console.error(
        "Failed to delete user:",
        error
      );

      setError(
        error?.response?.data?.message ||
          "Failed to delete user."
      );
    }
  };

  /*
  |--------------------------------------------------------------------------
  | Columns
  |--------------------------------------------------------------------------
  */

  const columns = [
    {
      key: "name",
      label: "User",
      sortable: true,

      render: (user) => (
        <div>
          <div className="font-semibold text-slate-800">
            {user.name}
          </div>

          <div className="mt-0.5 text-xs text-slate-400">
            #{user.id}
          </div>
        </div>
      ),
    },

    {
      key: "email",
      label: "Email",

      render: (user) => (
        <span className="text-slate-600">
          {user.email}
        </span>
      ),
    },

    {
      key: "role",
      label: "Role",

      render: (user) => (
        <span className="inline-flex rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
          {user.role?.name ||
            user.role?.slug ||
            "N/A"}
        </span>
      ),
    },

    {
      key: "is_active",
      label: "Status",

      render: (user) =>
        user.is_active ? (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Active
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-3 py-1 text-xs font-medium text-red-700">
            <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
            Inactive
          </span>
        ),
    },

    {
      key: "actions",
      label: "Actions",
      headerClassName: "text-right",

      cellClassName: "text-right",

      render: (user) => (
        <div className="flex justify-end gap-1">

          <Link
            to={`/users/${user.id}`}
            className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
            title="View"
          >
            <Eye size={17} />
          </Link>

          <Link
            to={`/users/${user.id}/edit`}
            className="rounded-lg p-2 text-blue-600 transition hover:bg-blue-50"
            title="Edit"
          >
            <Pencil size={17} />
          </Link>

          <button
            type="button"
            onClick={() =>
              handleDelete(user.id)
            }
            className="rounded-lg p-2 text-red-600 transition hover:bg-red-50"
            title="Delete"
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

        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

          <div>

            <h1 className="flex items-center gap-2 text-2xl font-bold text-slate-800">
              <Users className="h-6 w-6 text-slate-700" />
              Users
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Manage system users and their access.
            </p>

          </div>

          <Link
            to="/users/create"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            <Plus size={18} />
            Add User
          </Link>

        </div>

        <DataTable
          data={users}
          columns={columns}

          loading={loading}
          error={error}

          search={search}
          onSearch={handleSearch}
          searchPlaceholder="Search users..."

          sort="name"
          sortable={false}

          pagination={pagination}
          page={page}

          perPage={perPage}
          perPageOptions={[10, 20, 50]}

          onPageChange={handlePageChange}
          onPerPageChange={handlePerPageChange}

          onRefresh={handleRefresh}

          emptyMessage="No users found."
        />

      </div>

    </div>
  );
};

export default UserList;
