import {
  ChevronDown,
  ChevronUp,
  ChevronsUpDown,
  RefreshCw,
  Search,
} from "lucide-react";

const DataTable = ({
  /*
  |--------------------------------------------------------------------------
  | Data
  |--------------------------------------------------------------------------
  */

  data = [],

  columns = [],

  rowKey = "id",

  /*
  |--------------------------------------------------------------------------
  | Loading / Error
  |--------------------------------------------------------------------------
  */

  loading = false,

  error = null,

  /*
  |--------------------------------------------------------------------------
  | Search
  |--------------------------------------------------------------------------
  */

  searchable = true,

  search = "",

  onSearch,

  searchPlaceholder = "Search...",

  searchOnEnter = true,

  /*
  |--------------------------------------------------------------------------
  | Sorting
  |--------------------------------------------------------------------------
  */

  sortable = true,

  sort,

  direction = "asc",

  onSort,

  /*
  |--------------------------------------------------------------------------
  | Pagination
  |--------------------------------------------------------------------------
  */

  pagination = null,

  page = 1,

  perPage = 10,

  onPageChange,

  onPerPageChange,

  perPageOptions = [10, 20, 50],

  /*
  |--------------------------------------------------------------------------
  | Refresh
  |--------------------------------------------------------------------------
  */

  refreshable = true,

  onRefresh,

  /*
  |--------------------------------------------------------------------------
  | Empty State
  |--------------------------------------------------------------------------
  */

  emptyMessage = "No records found.",

  /*
  |--------------------------------------------------------------------------
  | Header
  |--------------------------------------------------------------------------
  */

  title,

  description,

  headerActions,

  /*
  |--------------------------------------------------------------------------
  | Styling
  |--------------------------------------------------------------------------
  */

  className = "",
}) => {
  /*
  |--------------------------------------------------------------------------
  | Sort Handler
  |--------------------------------------------------------------------------
  */

  const handleSort = (column) => {
    if (!sortable || !column.sortable || !onSort) {
      return;
    }

    onSort(column.key);
  };

  /*
  |--------------------------------------------------------------------------
  | Sort Icon
  |--------------------------------------------------------------------------
  */

  const renderSortIcon = (column) => {
    if (!sortable || !column.sortable) {
      return null;
    }

    if (sort !== column.key) {
      return (
        <ChevronsUpDown
          size={15}
          className="text-slate-400"
        />
      );
    }

    if (direction === "asc") {
      return (
        <ChevronUp
          size={15}
          className="text-slate-700"
        />
      );
    }

    return (
      <ChevronDown
        size={15}
        className="text-slate-700"
      />
    );
  };

  /*
  |--------------------------------------------------------------------------
  | Search Handler
  |--------------------------------------------------------------------------
  */

  const handleSearchChange = (event) => {
    if (onSearch) {
      onSearch(event.target.value);
    }
  };

  const handleSearchKeyDown = (event) => {
    if (
      searchOnEnter &&
      event.key === "Enter" &&
      onSearch
    ) {
      onSearch(event.target.value, true);
    }
  };

  /*
  |--------------------------------------------------------------------------
  | Pagination Values
  |--------------------------------------------------------------------------
  */

  const currentPage =
    pagination?.current_page ?? page ?? 1;

  const lastPage =
    pagination?.last_page ?? 1;

  const total =
    pagination?.total ?? data.length;

  const from =
    pagination?.from ??
    (data.length > 0
      ? (currentPage - 1) * perPage + 1
      : 0);

  const to =
    pagination?.to ??
    Math.min(currentPage * perPage, total);

  /*
  |--------------------------------------------------------------------------
  | Render
  |--------------------------------------------------------------------------
  */

  return (
    <div
      className={`space-y-4 ${className}`}
    >

      {/* ============================================================
          HEADER
      ============================================================ */}

      {(title || description || headerActions) && (
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

          <div>
            {title && (
              <h2 className="text-xl font-bold tracking-tight text-slate-800">
                {title}
              </h2>
            )}

            {description && (
              <p className="mt-1 text-sm text-slate-500">
                {description}
              </p>
            )}
          </div>

          {headerActions && (
            <div className="flex items-center gap-2">
              {headerActions}
            </div>
          )}

        </div>
      )}

      {/* ============================================================
          TOOLBAR
      ============================================================ */}

      {(searchable || refreshable || onPerPageChange) && (
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">

          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">

            {/* Search */}

            {searchable ? (
              <div className="relative w-full md:w-96">

                <Search
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="text"
                  value={search}
                  onChange={handleSearchChange}
                  onKeyDown={handleSearchKeyDown}
                  placeholder={searchPlaceholder}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-slate-400 focus:bg-white focus:ring-2 focus:ring-slate-100"
                />

              </div>
            ) : (
              <div />
            )}

            {/* Controls */}

            <div className="flex flex-wrap items-center gap-2">

              {onPerPageChange && (
                <select
                  value={perPage}
                  onChange={(event) =>
                    onPerPageChange(
                      Number(event.target.value)
                    )
                  }
                  className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600 outline-none focus:border-slate-400"
                >
                  {perPageOptions.map((option) => (
                    <option
                      key={option}
                      value={option}
                    >
                      {option} / page
                    </option>
                  ))}
                </select>
              )}

              {refreshable && onRefresh && (
                <button
                  type="button"
                  onClick={onRefresh}
                  disabled={loading}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <RefreshCw
                    size={16}
                    className={
                      loading
                        ? "animate-spin"
                        : ""
                    }
                  />

                  <span className="hidden sm:inline">
                    Refresh
                  </span>
                </button>
              )}

            </div>

          </div>

        </div>
      )}

      {/* ============================================================
          ERROR
      ============================================================ */}

      {error && (
        <div className="rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* ============================================================
          TABLE
      ============================================================ */}

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        <div className="overflow-x-auto">

          <table className="w-full text-left text-sm">

            {/* ======================================================
                TABLE HEADER
            ====================================================== */}

            <thead className="border-b border-slate-200 bg-slate-50">

              <tr>

                {columns.map((column) => (

                  <th
                    key={column.key}
                    className={`whitespace-nowrap px-5 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500 ${
                      column.headerClassName || ""
                    }`}
                    style={{
                      width: column.width,
                    }}
                  >

                    {column.sortable ? (
                      <button
                        type="button"
                        onClick={() =>
                          handleSort(column)
                        }
                        className="inline-flex items-center gap-2 transition hover:text-slate-800"
                      >
                        {column.label}

                        {renderSortIcon(column)}
                      </button>
                    ) : (
                      column.label
                    )}

                  </th>

                ))}

              </tr>

            </thead>

            {/* ======================================================
                TABLE BODY
            ====================================================== */}

            <tbody className="divide-y divide-slate-100">

              {loading ? (

                <LoadingRows
                  columns={columns}
                />

              ) : data.length === 0 ? (

                <tr>

                  <td
                    colSpan={columns.length}
                    className="px-5 py-16 text-center"
                  >

                    <div className="flex flex-col items-center">

                      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-100">
                        <Search
                          size={22}
                          className="text-slate-400"
                        />
                      </div>

                      <p className="mt-4 text-sm font-semibold text-slate-600">
                        {emptyMessage}
                      </p>

                      <p className="mt-1 text-xs text-slate-400">
                        Try changing your search or filters.
                      </p>

                    </div>

                  </td>

                </tr>

              ) : (

                data.map((row, rowIndex) => (

                  <tr
                    key={
                      typeof rowKey === "function"
                        ? rowKey(row)
                        : row[rowKey]
                    }
                    className="group transition hover:bg-slate-50"
                  >

                    {columns.map((column) => (

                      <td
                        key={column.key}
                        className={`px-5 py-4 text-slate-600 ${
                          column.cellClassName || ""
                        }`}
                      >

                        {column.render
                          ? column.render(
                              row,
                              rowIndex
                            )
                          : row[column.key] ?? "-"}

                      </td>

                    ))}

                  </tr>

                ))

              )}

            </tbody>

          </table>

        </div>

        {/* ============================================================
            PAGINATION
        ============================================================ */}

        {!loading && (
          <div className="flex flex-col gap-4 border-t border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">

            {/* Information */}

            <p className="text-sm text-slate-500">

              Showing{" "}

              <span className="font-medium text-slate-700">
                {from}
              </span>

              {" "}to{" "}

              <span className="font-medium text-slate-700">
                {to}
              </span>

              {" "}of{" "}

              <span className="font-medium text-slate-700">
                {total}
              </span>

              {" "}records

            </p>

            {/* Pagination */}

            {lastPage > 1 && (
              <div className="flex items-center gap-2">

                <button
                  type="button"
                  disabled={
                    currentPage <= 1
                  }
                  onClick={() =>
                    onPageChange?.(
                      currentPage - 1
                    )
                  }
                  className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Previous
                </button>

                <span className="rounded-xl bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700">
                  {currentPage} / {lastPage}
                </span>

                <button
                  type="button"
                  disabled={
                    currentPage >= lastPage
                  }
                  onClick={() =>
                    onPageChange?.(
                      currentPage + 1
                    )
                  }
                  className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next
                </button>

              </div>
            )}

          </div>
        )}

      </div>

    </div>
  );
};


/*
|--------------------------------------------------------------------------
| Loading Rows
|--------------------------------------------------------------------------
*/

const LoadingRows = ({ columns }) => {
  return (
    <>
      {[1, 2, 3, 4, 5].map((row) => (
        <tr key={row}>

          {columns.map((column) => (
            <td
              key={column.key}
              className="px-5 py-5"
            >
              <div className="h-4 animate-pulse rounded bg-slate-100" />
            </td>
          ))}

        </tr>
      ))}
    </>
  );
};

export default DataTable;
