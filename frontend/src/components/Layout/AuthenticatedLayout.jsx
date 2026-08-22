import { useState } from "react";
import { Outlet } from "react-router-dom";

import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

const AuthenticatedLayout = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ================================================ */}
      {/* SIDEBAR */}
      {/* ================================================ */}

      <Sidebar mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />

      {/* ================================================ */}
      {/* MAIN APPLICATION */}
      {/* ================================================ */}

      <div className="lg:pl-72">
        {/* ============================================== */}
        {/* TOPBAR */}
        {/* ============================================== */}

        <Topbar onMenuClick={() => setMobileOpen(true)} />

        {/* ============================================== */}
        {/* PAGE CONTENT */}
        {/* ============================================== */}

        <main className="min-h-[calc(100vh-5rem)]">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AuthenticatedLayout;
