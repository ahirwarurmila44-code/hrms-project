export default function Pagination({
    pagination,
    currentPage,
    onPageChange,
}) {

    if (!pagination) {
        return null;
    }


    const current =
        pagination.current_page ??
        currentPage ??
        1;


    const last =
        pagination.last_page ??
        1;


    const total =
        pagination.total ??
        0;


    const perPage =
        pagination.per_page ??
        10;


    /*
    |--------------------------------------------------------------------------
    | No Pagination Required
    |--------------------------------------------------------------------------
    */

    if (total === 0) {

        return (
            <div className="text-sm text-gray-500">
                No records found.
            </div>
        );

    }


    /*
    |--------------------------------------------------------------------------
    | Generate Page Numbers
    |--------------------------------------------------------------------------
    */

    const pages = [];

    for (
        let page = 1;
        page <= last;
        page++
    ) {

        pages.push(page);

    }


    /*
    |--------------------------------------------------------------------------
    | Calculate Showing Range
    |--------------------------------------------------------------------------
    */

    const from =
        pagination.from ??
        ((current - 1) * perPage) + 1;


    const to =
        pagination.to ??
        Math.min(
            current * perPage,
            total
        );


    return (

        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">


            {/* --------------------------------------------------------------
                Showing
            -------------------------------------------------------------- */}

            <div className="text-sm text-gray-600">

                Showing{" "}

                <span className="font-medium">
                    {from}
                </span>

                {" "}to{" "}

                <span className="font-medium">
                    {to}
                </span>

                {" "}of{" "}

                <span className="font-medium">
                    {total}
                </span>

                {" "}employees

            </div>


            {/* --------------------------------------------------------------
                Pagination Buttons
            -------------------------------------------------------------- */}

            <div className="flex items-center gap-1">


                {/* Previous */}

                <button
                    type="button"
                    disabled={current <= 1}
                    onClick={() =>
                        onPageChange(
                            current - 1
                        )
                    }
                    className={`
                        px-3
                        py-2
                        border
                        rounded
                        text-sm
                        ${
                            current <= 1
                                ? "text-gray-400 bg-gray-100 cursor-not-allowed"
                                : "hover:bg-gray-100"
                        }
                    `}
                >
                    Previous
                </button>


                {/* Page Numbers */}

                {pages.map((page) => (

                    <button
                        type="button"
                        key={page}
                        onClick={() =>
                            onPageChange(page)
                        }
                        className={`
                            px-3
                            py-2
                            border
                            rounded
                            text-sm
                            ${
                                page === current
                                    ? "bg-blue-600 text-white border-blue-600"
                                    : "hover:bg-gray-100"
                            }
                        `}
                    >
                        {page}
                    </button>

                ))}


                {/* Next */}

                <button
                    type="button"
                    disabled={current >= last}
                    onClick={() =>
                        onPageChange(
                            current + 1
                        )
                    }
                    className={`
                        px-3
                        py-2
                        border
                        rounded
                        text-sm
                        ${
                            current >= last
                                ? "text-gray-400 bg-gray-100 cursor-not-allowed"
                                : "hover:bg-gray-100"
                        }
                    `}
                >
                    Next
                </button>

            </div>

        </div>

    );

}