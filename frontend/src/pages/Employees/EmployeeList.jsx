<div className="flex items-center gap-2">

    <PermissionGuard permission="employees.create">
        <button
            onClick={() => navigate("/employees/create")}
            className="rounded-lg bg-indigo-600 px-4 py-2 text-white"
        >
            Add Employee
        </button>
    </PermissionGuard>
    
    <PermissionGuard permission="employees.view">
        <button
            onClick={() =>
                navigate(`/employees/${employee.id}`)
            }
            className="rounded-md bg-gray-100 px-3 py-1.5 text-sm"
        >
            View
        </button>
    </PermissionGuard>

    <PermissionGuard permission="employees.update">
        <button
            onClick={() =>
                navigate(`/employees/${employee.id}/edit`)
            }
            className="rounded-md bg-blue-600 px-3 py-1.5 text-sm text-white"
        >
            Edit
        </button>
    </PermissionGuard>

    <PermissionGuard permission="employees.delete">
        <button
            onClick={() =>
                handleDelete(employee.id)
            }
            className="rounded-md bg-red-600 px-3 py-1.5 text-sm text-white"
        >
            Delete
        </button>
    </PermissionGuard>

</div>