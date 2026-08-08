import {
    useReactTable,
    getCoreRowModel,
    flexRender,
} from "@tanstack/react-table";

import { useMemo } from "react";

import EmployeeActions from "./EmployeeActions";
import StatusToggle from "./StatusToggle";

export default function EmployeeTable({
    employees = [],
    loading,
    onDelete,
    onStatusToggle,
}) {

    const columns = useMemo(
        () => [
            {
                accessorKey: "photo_url",
                header: "Photo",

                cell: ({ row }) => (
                    <img
                        src={row.original.photo_url || "/avatar.png"}
                        alt="avatar"
                        className="w-10 h-10 rounded-full object-cover"
                    />
                ),
            },

            {
                accessorKey: "employee_code",
                header: "Code",
            },

            {
                id: "employee",
                header: "Employee",

                cell: ({ row }) => (
                    <div>
                        <div className="font-semibold">
                            {row.original.first_name}{" "}
                            {row.original.last_name}
                        </div>

                        <div className="text-gray-500 text-sm">
                            {row.original.email}
                        </div>
                    </div>
                ),
            },

            {
                id: "department",
                header: "Department",

                cell: ({ row }) =>
                    row.original.department?.name ?? "-",
            },

            {
                id: "designation",
                header: "Designation",

                cell: ({ row }) =>
                    row.original.designation?.name ?? "-",
            },

            {
                accessorKey: "joining_date",
                header: "Joining Date",

                cell: ({ row }) =>
                    row.original.joining_date ?? "-",
            },

            {
                accessorKey: "status",
                header: "Status",

                cell: ({ row }) => {

                    const employee = row.original;

                    const isActive =
                        employee.status === "active";

                    return (
                        <div className="flex items-center gap-2">

                            <StatusToggle
                                status={employee.status}
                                onChange={() => onStatusToggle?.(employee)}
                            />

                            <span
                                className={
                                    isActive
                                        ? "text-green-600 font-small"
                                        : "text-gray-500 font-small"
                                }
                            >
                                {isActive
                                    ? "Active"
                                    : "Inactive"}
                            </span>

                        </div>
                    );
                },
            },

            {
                id: "actions",
                header: "Actions",

                cell: ({ row }) => (
                    <EmployeeActions
                        employee={row.original}
                        onDelete={onDelete}
                    />
                ),
            },
        ],
        [onDelete, onStatusToggle]
    );

    const table = useReactTable({
        data: employees,
        columns,
        getCoreRowModel: getCoreRowModel(),
    });

    if (loading) {
        return (
            <div className="text-center py-10">
                Loading Employees...
            </div>
        );
    }

    if (employees.length === 0) {
        return (
            <div className="text-center py-10 text-gray-500">
                No employees found.
            </div>
        );
    }

    return (
        <div className="overflow-x-auto bg-white rounded-xl shadow">

            <table className="min-w-full">

                <thead className="bg-gray-100">

                    {table.getHeaderGroups().map(
                        (headerGroup) => (
                            <tr key={headerGroup.id}>

                                {headerGroup.headers.map(
                                    (header) => (
                                        <th
                                            key={header.id}
                                            className="px-2 py-2 text-left"
                                        >
                                            {flexRender(
                                                header.column
                                                    .columnDef
                                                    .header,
                                                header.getContext()
                                            )}
                                        </th>
                                    )
                                )}

                            </tr>
                        )
                    )}

                </thead>

                <tbody>

                    {table.getRowModel().rows.map(
                        (row) => (

                            <tr
                                key={row.id}
                                className="border-b hover:bg-gray-50"
                            >

                                {row
                                    .getVisibleCells()
                                    .map((cell) => (

                                        <td
                                            key={cell.id}
                                            className="px-2 py-2"
                                        >
                                            {flexRender(
                                                cell.column.columnDef
                                                    .cell,
                                                cell.getContext()
                                            )}
                                        </td>

                                    ))}

                            </tr>
                        )
                    )}

                </tbody>

            </table>

        </div>
    );
}