import {
    FaPlus,
    FaSyncAlt,
    FaFileExport
} from "react-icons/fa";

import { useNavigate } from "react-router-dom";

export default function Toolbar({ onRefresh }) {

    const navigate = useNavigate();

    return (

        <div className="flex flex-col md:flex-row justify-between items-center gap-4">

            <div>
                <h1 className="text-3xl font-bold">
                    Employees
                </h1>

                <p className="text-gray-500">
                    Manage employee records
                </p>
            </div>

            <div className="flex gap-3">

                <button
                    onClick={() => navigate("/employees/create")}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition"
                >
                    <FaPlus />
                    Add Employee
                </button>

                <button
                    className="border px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-gray-100 transition"
                >
                    <FaFileExport />
                    Export
                </button>

                <button
                    onClick={onRefresh}
                    className="border px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-gray-100 transition"
                >
                    <FaSyncAlt />
                    Refresh
                </button>

            </div>

        </div>

    );
}