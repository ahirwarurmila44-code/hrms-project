import Navbar from "../components/Navbar";
import Sidebar from "../components/Layout/Sidebar";

const DashboardLayout = ({ children }) => {
    return (
        <div className="flex h-screen bg-gray-100">

            <Sidebar />

            <div className="flex flex-col flex-1">

                {/* <Navbar /> */}

                <main className="flex-1 px-3 overflow-auto">
                    {children}
                </main>

            </div>

        </div>
    );
};

export default DashboardLayout;