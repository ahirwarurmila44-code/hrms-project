import { useCallback, useEffect, useState } from "react";

import { Eye, Pencil, Plus, Trash2 } from "lucide-react";

import { useNavigate } from "react-router-dom";

import DashboardLayout from "../../layouts/DashboardLayout";

import useDepartments from "../../hooks/useDepartments";
import useDepartment from "../../hooks/useDepartment";

import Table from "../../components/Commonn/Table";

export default function DepartmentList() {
  const navigate = useNavigate();

  /*
  |--------------------------------------------------------------------------
  | Departments
  |--------------------------------------------------------------------------
  */

  const { departments, pagination, loading, error, fetchDepartments } =
    useDepartments();

  /*
  |--------------------------------------------------------------------------
  | Department Actions
  |--------------------------------------------------------------------------
  */

  const { deleteDepartment, toggleStatus } = useDepartment();

  /*
  |--------------------------------------------------------------------------
  | Filters
  |--------------------------------------------------------------------------
  */

  const [search, setSearch] = useState("");

  const [sort, setSort] = useState("name");

  const [direction, setDirection] = useState("asc");

  const [page, setPage] = useState(1);

  const [perPage, setPerPage] = useState(10);

  /*
  |--------------------------------------------------------------------------
  | Load Departments
  |--------------------------------------------------------------------------
  */

  const loadDepartments = useCallback(() => {
    fetchDepartments({
      page,
      per_page: perPage,
      search,
      sort,
      direction,
    });
  }, [page, perPage, search, sort, direction, fetchDepartments]);

  /*
  |--------------------------------------------------------------------------
  | Initial / Filter Load
  |--------------------------------------------------------------------------
  */

  useEffect(() => {
    loadDepartments();
  }, [loadDepartments]);

  /*
  |--------------------------------------------------------------------------
  | Search
  |--------------------------------------------------------------------------
  */

  const handleSearch = (value) => {
    setSearch(value);
    setPage(1);
  };

  /*
  |--------------------------------------------------------------------------
  | Sorting
  |--------------------------------------------------------------------------
  */

  const handleSort = (column) => {
    if (sort === column) {
      setDirection((previous) => (previous === "asc" ? "desc" : "asc"));
    } else {
      setSort(column);
      setDirection("asc");
    }

    setPage(1);
  };

  /*
  |--------------------------------------------------------------------------
  | Status
  |--------------------------------------------------------------------------
  */

  const isActive = (status) => {
    return Number(status) === 1;
  };

  const handleStatusToggle = async (department) => {
    const currentlyActive = isActive(department.status);

    const newStatus = currentlyActive ? "inactive" : "active";

    const confirmed = window.confirm(
      `Are you sure you want to ${newStatus} this department?`,
    );

    if (!confirmed) {
      return;
    }

    try {
      await toggleStatus(department.id);

      alert(
        currentlyActive
          ? "Department deactivated successfully."
          : "Department activated successfully.",
      );

      await loadDepartments();
    } catch (error) {
      console.error("Toggle status error:", error);

      alert(
        error.response?.data?.message || "Unable to update department status.",
      );
    }
  };

  /*
  |--------------------------------------------------------------------------
  | Delete
  |--------------------------------------------------------------------------
  */

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this department?",
    );

    if (!confirmed) {
      return;
    }

    try {
      await deleteDepartment(id);

      alert("Department deleted successfully.");

      await loadDepartments();
    } catch (error) {
      console.error("Delete department error:", error);

      alert(error.response?.data?.message || "Unable to delete department.");
    }
  };

  /*
  |--------------------------------------------------------------------------
  | Refresh
  |--------------------------------------------------------------------------
  */

  const handleRefresh = () => {
    loadDepartments();
  };

  /*
  |--------------------------------------------------------------------------
  | Columns
  |--------------------------------------------------------------------------
  */

  const columns = [
    {
      key: "name",
      label: "Name",
      sortable: true,

      render: (department) => (
        <div>
          <div className="font-semibold text-slate-800">{department.name}</div>

          <div className="mt-0.5 text-xs text-slate-400">
            Department #{department.id}
          </div>
        </div>
      ),
    },

    {
      key: "status",
      label: "Status",
      sortable: true,

      render: (department) => {
        const active = isActive(department.status);

        return (
          <div className="flex items-center gap-3">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${
                active
                  ? "bg-emerald-50 text-emerald-700"
                  : "bg-red-50 text-red-700"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  active ? "bg-emerald-500" : "bg-red-500"
                }`}
              />

              {active ? "Active" : "Inactive"}
            </span>

            {/* Toggle */}

            <button
              type="button"
              onClick={() => handleStatusToggle(department)}
              disabled={loading}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition ${
                active ? "bg-emerald-500" : "bg-slate-300"
              } disabled:cursor-not-allowed disabled:opacity-50`}
              title={active ? "Deactivate" : "Activate"}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${
                  active ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </button>
          </div>
        );
      },
    },

    {
      key: "actions",
      label: "Actions",

      headerClassName: "text-right",

      cellClassName: "text-right",

      render: (department) => (
        <div className="flex justify-end gap-1">
          <button
            type="button"
            onClick={() => navigate(`/departments/${department.id}`)}
            className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
            title="View"
          >
            <Eye size={17} />
          </button>

          <button
            type="button"
            onClick={() => navigate(`/departments/${department.id}/edit`)}
            className="rounded-lg p-2 text-blue-600 transition hover:bg-blue-50"
            title="Edit"
          >
            <Pencil size={17} />
          </button>

          <button
            type="button"
            onClick={() => handleDelete(department.id)}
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
    <DashboardLayout>
      <div className="p-4 sm:p-6 lg:p-8">
        <div className="mx-auto max-w-7xl">
          {/* ============================================================
              PAGE HEADER
          ============================================================ */}

          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-800">
                Departments
              </h1>

              <p className="mt-1 text-sm text-slate-500">
                Manage organization departments.
              </p>
            </div>

            <button
              type="button"
              onClick={() => navigate("/departments/create")}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              <Plus size={18} />
              Add Department
            </button>
          </div>

          {/* ============================================================
              REUSABLE TABLE
          ============================================================ */}

          <Table
            data={departments}
            columns={columns}
            loading={loading}
            error={error}
            search={search}
            onSearch={handleSearch}
            searchPlaceholder="Search departments..."
            sortable
            sort={sort}
            direction={direction}
            onSort={handleSort}
            pagination={pagination}
            page={page}
            perPage={perPage}
            perPageOptions={[10, 20, 50]}
            onPageChange={setPage}
            onPerPageChange={(value) => {
              setPerPage(value);
              setPage(1);
            }}
            onRefresh={handleRefresh}
            emptyMessage="No departments found."
          />
        </div>
      </div>
    </DashboardLayout>
  );
}
