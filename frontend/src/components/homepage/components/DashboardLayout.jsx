
import { Outlet } from "react-router-dom";
import Sidebar from "../sidebar/Sidebar.jsx";
import Topbar from "../topbar/Topbar.jsx";

import "./DashboardLayout.css";

export default function DashboardLayout() {
    return (
        <div className="dashboard-layout">

            {/* Left navigation */}
            <Sidebar />

            {/* Right section */}
            <div className="dashboard-right">

                {/* Top navigation */}
                <Topbar />

                {/* Dynamic page content */}
                <main className="dashboard-content">
                    <Outlet />
                </main>

            </div>

        </div>
    );
}
