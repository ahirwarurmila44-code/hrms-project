import {
    useReactTable,
    getCoreRowModel,
    flexRender,
} from "@tanstack/react-table";

import { useMemo } from "react";

import EmployeeActions from "./EmployeeActions";
import StatusBadge from "./StatusBadge";

export default function EmployeeTable({
    employees,
    loading,
    onDelete,
}) {

    const columns = useMemo(() => [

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
            header: "Code",
            accessorKey: "employee_code",
        },

        {
            header: "Employee",

            cell: ({ row }) => (

                <>
                    <div className="font-semibold">
                        {row.original.first_name} {row.original.last_name}
                    </div>

                    <div className="text-gray-500 text-sm">
                        {row.original.email}
                    </div>
                </>
            ),
        },

        {
            header: "Department",

            cell: ({ row }) =>
                row.original.department?.name ?? "-",
        },

        {
            header: "Designation",

            cell: ({ row }) =>
                row.original.designation?.name ?? "-",
        },

        {
            header: "Joining Date",
            accessorKey: "joining_date",
        },

        {
            header: "Status",

            cell: ({ row }) => (
                <StatusBadge
                    status={row.original.status}
                />
            ),
        },

        {
            header: "Actions",

            cell: ({ row }) => (
                <EmployeeActions
                    employee={row.original}
                    onDelete={onDelete}
                />
            ),
        },

    ], [onDelete]);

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

                    {table.getHeaderGroups().map(headerGroup => (

                        <tr key={headerGroup.id}>

                            {headerGroup.headers.map(header => (

                                <th
                                    key={header.id}
                                    className="px-4 py-3 text-left"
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

                <tbody>

                    {table.getRowModel().rows.map(row => (

                        <tr
                            key={row.id}
                            className="border-b hover:bg-gray-50"
                        >

                            {row.getVisibleCells().map(cell => (

                                <td
                                    key={cell.id}
                                    className="px-4 py-3"
                                >
                                    {flexRender(
                                        cell.column.columnDef.cell,
                                        cell.getContext()
                                    )}
                                </td>

                            ))}

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>

    );
}

// import { useMemo, useEffect } from "react";
// import { useReactTable, getCoreRowModel, flexRender} from "@tanstack/react-table";
// import StatusBadge from "./StatusBadge";
// import EmployeeActions from "./EmployeeActions";
// import TableSkeleton from "./TableSkeleton";

// export default function EmployeeTable({ employees = [], loading, onDelete,}) {

//     useEffect(() => {
//         console.log("EmployeeTable Data:", employees);
//     }, [employees]);

//     const columns = useMemo(
//         () => [
//             {
//                 accessorKey: "photo_url",
//                 header: "Photo",
//                 cell: ({ row }) => (
//                     <img
//                         src={row.original.photo_url || "/avatar.png"}
//                         alt="avatar"
//                         className="w-10 h-10 rounded-full"
//                     />
//                 ),
//             },

//             {
//                 accessorKey: "employee_code",
//                 header: "Employee Code",
//                 cell: info => info.getValue(),
//             },

//             {
//                 accessorKey: "full_name",
//                 header: "Employee",
//                 cell: info => info.getValue(),
//             },

//             {
//                 accessorKey: "department.name",
//                 header: "Department",
//                 cell: ({ row }) =>
//                     row.original.department?.name || "-",
//             },

//             {
//                 accessorKey: "designation.name",
//                 header: "Designation",
//                 cell: ({ row }) =>
//                     row.original.designation?.name || "-",
//             },

//             {
//                 accessorKey: "status",
//                 header: "Status",
//                 cell: ({ row }) => (
//                     <StatusBadge
//                         status={row.original.status}
//                     />
//                 ),
//             },

//             {
//                 accessorKey: "joining_date",
//                 header: "Joining",
//                 cell: info => info.getValue() || "-",
//             },

//             {
//                 id: "action",
//                 header: "Action",
//                 cell: ({ row }) => (
//                     <EmployeeActions
//                         employee={row.original}
//                         onDelete={onDelete}
//                     />
//                 ),
//             },
//         ],
//         [onDelete]
//     );

//     const table = useReactTable({
//         data: employees,
//         columns,
//         getCoreRowModel: getCoreRowModel(),
//     });
//     return (
//         <div className="bg-white rounded-lg shadow overflow-x-auto">

//             <table className="min-w-full border-collapse">

//                 <thead className="bg-gray-100">
//                     {table.getHeaderGroups().map((headerGroup) => (
//                         <tr key={headerGroup.id}>
//                             {headerGroup.headers.map((header) => (
//                                 <th
//                                     key={header.id}
//                                     className="p-1 text-left border"
//                                 >
//                                     {flexRender(
//                                         header.column.columnDef.header,
//                                         header.getContext()
//                                     )}
//                                 </th>
//                             ))}
//                         </tr>
//                     ))}
//                 </thead>

//                 {loading ? (
//                     <TableSkeleton />
//                 ) : (
//                     <tbody>
//                         {table.getRowModel().rows.length > 0 ? (
//                             table.getRowModel().rows.map((row) => (
//                                 <tr
//                                     key={row.id}
//                                     className="border-b hover:bg-gray-50"
//                                 >
//                                     {row.getVisibleCells().map((cell) => (
//                                         <td
//                                             key={cell.id}
//                                             className="p-1 border"
//                                         >
//                                             {flexRender(
//                                                 cell.column.columnDef.cell ??
//                                                     (() => cell.getValue()),
//                                                 cell.getContext()
//                                             )}
//                                         </td>
//                                     ))}
//                                 </tr>
//                             ))
//                         ) : (
//                             <tr>
//                                 <td
//                                     colSpan={columns.length}
//                                     className="text-center py-1"
//                                 >
//                                     No Employees Found
//                                 </td>
//                             </tr>
//                         )}
//                     </tbody>
//                 )}
//             </table>
//         </div>
//     );
// }