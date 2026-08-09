export default function DesignationTable({
    designations,
    loading,
    onView,
    onEdit,
    onDelete,
    onStatusToggle,
    onSort,
}) {

    return (
        <div className="bg-white rounded-lg shadow overflow-hidden">

            <div className="overflow-x-auto">

                <table className="min-w-full">

                    <thead className="bg-gray-100">

                        <tr>

                            <th className="px-6 py-3 text-left text-sm font-semibold">
                                #
                            </th>

                            <th
                                className="px-6 py-3 text-left text-sm font-semibold cursor-pointer"
                                onClick={() =>
                                    onSort("code")
                                }
                            >
                                Code
                            </th>

                            <th
                                className="px-6 py-3 text-left text-sm font-semibold cursor-pointer"
                                onClick={() =>
                                    onSort("name")
                                }
                            >
                                Designation
                            </th>

                            <th className="px-6 py-3 text-left text-sm font-semibold">
                                Department
                            </th>

                            <th className="px-6 py-3 text-left text-sm font-semibold">
                                Status
                            </th>

                            <th className="px-6 py-3 text-right text-sm font-semibold">
                                Actions
                            </th>

                        </tr>

                    </thead>

                    <tbody className="divide-y">

                        {loading && (

                            <tr>

                                <td
                                    colSpan="6"
                                    className="text-center py-8"
                                >
                                    Loading...
                                </td>

                            </tr>

                        )}


                        {!loading &&
                            designations.length === 0 && (

                                <tr>

                                    <td
                                        colSpan="6"
                                        className="text-center py-8 text-gray-500"
                                    >
                                        No designations found.
                                    </td>

                                </tr>

                            )}


                        {!loading &&
                            designations.map(
                                (designation, index) => (

                                    <tr
                                        key={designation.id}
                                        className="hover:bg-gray-50"
                                    >

                                        <td className="px-6 py-4">
                                            {index + 1}
                                        </td>

                                        <td className="px-6 py-4 font-medium">
                                            {designation.code}
                                        </td>

                                        <td className="px-6 py-4">
                                            {designation.name}
                                        </td>

                                        <td className="px-6 py-4">
                                            {designation.department?.name ??
                                                "-"}
                                        </td>

                                        <td className="px-6 py-4">

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    onStatusToggle(
                                                        designation
                                                    )
                                                }
                                                className={
                                                    designation.status
                                                        ? "px-3 py-1 rounded-full text-xs bg-green-100 text-green-700"
                                                        : "px-3 py-1 rounded-full text-xs bg-red-100 text-red-700"
                                                }
                                            >
                                                {designation.status
                                                    ? "Active"
                                                    : "Inactive"}
                                            </button>

                                        </td>

                                        <td className="px-6 py-4">

                                            <div className="flex justify-end gap-2">

                                                <button
                                                    onClick={() =>
                                                        onView(
                                                            designation.id
                                                        )
                                                    }
                                                    className="px-3 py-1 bg-gray-200 rounded"
                                                >
                                                    View
                                                </button>

                                                <button
                                                    onClick={() =>
                                                        onEdit(
                                                            designation.id
                                                        )
                                                    }
                                                    className="px-3 py-1 bg-blue-600 text-white rounded"
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    onClick={() =>
                                                        onDelete(
                                                            designation
                                                        )
                                                    }
                                                    className="px-3 py-1 bg-red-600 text-white rounded"
                                                >
                                                    Delete
                                                </button>

                                            </div>

                                        </td>

                                    </tr>

                                )
                            )}

                    </tbody>

                </table>

            </div>

        </div>
    );
}