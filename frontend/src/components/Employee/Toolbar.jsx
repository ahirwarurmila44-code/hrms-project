import {

    FaPlus,

    FaSyncAlt,

    FaFileExport

} from "react-icons/fa";

export default function Toolbar({

    onRefresh

}) {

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
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2"
                >

                    <FaPlus />

                    Add Employee

                </button>

                <button
                    className="border px-4 py-2 rounded-lg flex items-center gap-2"
                >

                    <FaFileExport />

                    Export

                </button>

                <button

                    onClick={onRefresh}

                    className="border px-4 py-2 rounded-lg flex items-center gap-2"

                >

                    <FaSyncAlt />

                    Refresh

                </button>

            </div>

        </div>

    );

}