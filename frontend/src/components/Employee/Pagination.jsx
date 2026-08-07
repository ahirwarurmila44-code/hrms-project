export default function Pagination({
    pagination,
    filters,
    setFilters,
}) {

    if (!pagination?.total) return null;

    const changePage = (page) => {

        if (page < 1 || page > pagination.last_page) return;

        setFilters(prev => ({
            ...prev,
            page,
        }));

    };

    return (

        <div className="flex flex-col md:flex-row justify-between items-center mt-6 gap-4">

            <div className="text-gray-600">

                Showing

                <strong> {pagination.from} </strong>

                to

                <strong> {pagination.to} </strong>

                of

                <strong> {pagination.total} </strong>

                employees

            </div>

            <div className="flex items-center gap-2">

                <button
                    disabled={pagination.current_page === 1}
                    onClick={() => changePage(pagination.current_page - 1)}
                    className="px-3 py-2 border rounded disabled:opacity-50"
                >
                    Previous
                </button>

                {

                    [...Array(pagination.last_page)].map((_, index) => {

                        const page = index + 1;

                        return (

                            <button
                                key={page}
                                onClick={() => changePage(page)}
                                className={`px-3 py-2 rounded border ${
                                    pagination.current_page === page
                                        ? "bg-blue-600 text-white"
                                        : ""
                                }`}
                            >
                                {page}
                            </button>

                        );

                    })

                }

                <button
                    disabled={
                        pagination.current_page === pagination.last_page
                    }
                    onClick={() => changePage(pagination.current_page + 1)}
                    className="px-3 py-2 border rounded disabled:opacity-50"
                >
                    Next
                </button>

            </div>

        </div>

    );

}

// export default function Pagination({

//     pagination,

//     params,

//     setParams

// }) {

//     if (!pagination.total) return null;

//     return (

//         <div className="flex justify-between items-center mt-6">

//             <button

//                 disabled={pagination.current_page === 1}

//                 onClick={() =>
//                     setParams({
//                         ...params,
//                         page: pagination.current_page - 1
//                     })
//                 }

//                 className="px-4 py-2 border rounded disabled:opacity-50"

//             >

//                 Previous

//             </button>

//             <div>

//                 Page {pagination.current_page}

//                 {" "}of{" "}

//                 {pagination.last_page}

//             </div>

//             <button

//                 disabled={
//                     pagination.current_page ===
//                     pagination.last_page
//                 }

//                 onClick={() =>
//                     setParams({
//                         ...params,
//                         page: pagination.current_page + 1
//                     })
//                 }

//                 className="px-4 py-2 border rounded disabled:opacity-50"

//             >

//                 Next

//             </button>

//         </div>

//     );

// }