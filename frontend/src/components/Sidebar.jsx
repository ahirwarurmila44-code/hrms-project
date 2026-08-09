import { Link } from "react-router-dom";

const Sidebar = () => {
    return (
        <aside className="w-64 bg-gray-100 text-white">

            <div className="p-5 text-2xl font-bold border-b border-blue-700 rounded-full">
                HRMS
            </div>

            <nav className="p-4 space-y-2">

                <Link
                    to="/dashboard"
                    className="block px-4 py-2 rounded hover:bg-gray-700"
                >
                    Dashboard
                </Link>

                <Link
                    to="/employees"
                    className="block px-4 py-2 rounded hover:bg-gray-700"
                >
                    Employees
                </Link>

                <Link
                    to="/departments"
                    className="block px-4 py-2 rounded hover:bg-gray-700"
                >
                    Departments
                </Link>
                <Link
                    to="/designations"
                    className="block px-4 py-2 rounded hover:bg-gray-700"
                >
                    Designations
                </Link>

            </nav>
        </aside>
    );
};

export default Sidebar;