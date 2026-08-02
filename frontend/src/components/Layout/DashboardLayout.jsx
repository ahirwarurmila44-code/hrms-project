import Sidebar from "./Sidebar";
// import Navbar from "./Navbar";

export default function DashboardLayout({ children }) {
    return (
        <div className="min-h-screen bg-slate-100 flex">

            <Sidebar />

            <div className="flex-1 flex flex-col">

                {/* <Navbar /> */}

                <main className="p-6">

                    {children}

                </main>

            </div>

        </div>
    );
}