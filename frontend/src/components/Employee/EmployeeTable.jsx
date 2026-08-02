import { useMemo, useEffect } from "react";
import { useReactTable, getCoreRowModel, flexRender} from "@tanstack/react-table";
import StatusBadge from "./StatusBadge";
import ActionDropdown from "./ActionDropdown";
import TableSkeleton from "./TableSkeleton";

export default function EmployeeTable({ employees = [], loading, onDelete,}) {

    useEffect(() => {
        console.log("EmployeeTable Data:", employees);
    }, [employees]);

    const columns = useMemo(
        () => [
            {
                accessorKey: "photo_url",
                header: "Photo",
                cell: ({ row }) => (
                    <img
                        src={row.original.photo_url || "/avatar.png"}
                        alt="avatar"
                        className="w-10 h-10 rounded-full"
                    />
                ),
            },

            {
                accessorKey: "employee_code",
                header: "Employee Code",
                cell: info => info.getValue(),
            },

            {
                accessorKey: "full_name",
                header: "Employee",
                cell: info => info.getValue(),
            },

            {
                accessorKey: "department.name",
                header: "Department",
                cell: ({ row }) =>
                    row.original.department?.name || "-",
            },

            {
                accessorKey: "designation.name",
                header: "Designation",
                cell: ({ row }) =>
                    row.original.designation?.name || "-",
            },

            {
                accessorKey: "status",
                header: "Status",
                cell: ({ row }) => (
                    <StatusBadge
                        status={row.original.status}
                    />
                ),
            },

            {
                accessorKey: "joining_date",
                header: "Joining",
                cell: info => info.getValue() || "-",
            },

            {
                id: "action",
                header: "Action",
                cell: ({ row }) => (
                    <ActionDropdown
                        employee={row.original}
                        onDelete={onDelete}
                    />
                ),
            },
        ],
        [onDelete]
    );

    const table = useReactTable({
        data: employees,
        columns,
        getCoreRowModel: getCoreRowModel(),
    });
    return (
        <div className="bg-white rounded-lg shadow overflow-x-auto">

            <table className="min-w-full border-collapse">

                <thead className="bg-gray-100">
                    {table.getHeaderGroups().map((headerGroup) => (
                        <tr key={headerGroup.id}>
                            {headerGroup.headers.map((header) => (
                                <th
                                    key={header.id}
                                    className="p-1 text-left border"
                                >
                                    {flexRender(
                                        header.column.columnDef.header,
                                        header.getContext()
                                    )}
                                </th>
                            ))}
                        </tr>
                    ))}
                </thead>

                {loading ? (
                    <TableSkeleton />
                ) : (
                    <tbody>
                        {table.getRowModel().rows.length > 0 ? (
                            table.getRowModel().rows.map((row) => (
                                <tr
                                    key={row.id}
                                    className="border-b hover:bg-gray-50"
                                >
                                    {row.getVisibleCells().map((cell) => (
                                        <td
                                            key={cell.id}
                                            className="p-1 border"
                                        >
                                            {flexRender(
                                                cell.column.columnDef.cell ??
                                                    (() => cell.getValue()),
                                                cell.getContext()
                                            )}
                                        </td>
                                    ))}
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td
                                    colSpan={columns.length}
                                    className="text-center py-1"
                                >
                                    No Employees Found
                                </td>
                            </tr>
                        )}
                    </tbody>
                )}
            </table>
        </div>
    );
}