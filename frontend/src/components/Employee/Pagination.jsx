export default function Pagination({

    pagination,

    params,

    setParams

}) {

    if (!pagination.total) return null;

    return (

        <div className="flex justify-between items-center mt-6">

            <button

                disabled={pagination.current_page === 1}

                onClick={() =>
                    setParams({
                        ...params,
                        page: pagination.current_page - 1
                    })
                }

                className="px-4 py-2 border rounded disabled:opacity-50"

            >

                Previous

            </button>

            <div>

                Page {pagination.current_page}

                {" "}of{" "}

                {pagination.last_page}

            </div>

            <button

                disabled={
                    pagination.current_page ===
                    pagination.last_page
                }

                onClick={() =>
                    setParams({
                        ...params,
                        page: pagination.current_page + 1
                    })
                }

                className="px-4 py-2 border rounded disabled:opacity-50"

            >

                Next

            </button>

        </div>

    );

}