export default function DesignationFilters({
    search,
    setSearch,
    departmentId,
    setDepartmentId,
    status,
    setStatus,
    departments,
    onSearch,
    onReset,
}) {

    return (
        <div className="bg-white rounded-lg shadow p-4 mb-6">

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">

                {/* Search */}

                <div>

                    <label className="block text-sm font-medium mb-1">
                        Search
                    </label>

                    <input
                        type="text"
                        value={search}
                        onChange={(e) =>
                            setSearch(e.target.value)
                        }
                        placeholder="Code or name..."
                        className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
                    />

                </div>


                {/* Department */}

                <div>

                    <label className="block text-sm font-medium mb-1">
                        Department
                    </label>

                    <select
                        value={departmentId}
                        onChange={(e) =>
                            setDepartmentId(e.target.value)
                        }
                        className="w-full border rounded-lg px-3 py-2"
                    >

                        <option value="">
                            All Departments
                        </option>

                        {departments.map((department) => (

                            <option
                                key={department.id}
                                value={department.id}
                            >
                                {department.name}
                            </option>

                        ))}

                    </select>

                </div>


                {/* Status */}

                <div>

                    <label className="block text-sm font-medium mb-1">
                        Status
                    </label>

                    <select
                        value={status}
                        onChange={(e) =>
                            setStatus(e.target.value)
                        }
                        className="w-full border rounded-lg px-3 py-2"
                    >

                        <option value="">
                            All Status
                        </option>

                        <option value="1">
                            Active
                        </option>

                        <option value="0">
                            Inactive
                        </option>

                    </select>

                </div>


                {/* Buttons */}

                <div className="flex items-end gap-2">

                    <button
                        type="button"
                        onClick={onSearch}
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                    >
                        Search
                    </button>

                    <button
                        type="button"
                        onClick={onReset}
                        className="bg-gray-200 px-4 py-2 rounded-lg hover:bg-gray-300"
                    >
                        Reset
                    </button>

                </div>

            </div>

        </div>
    );
}