
import { useState } from "react";
import { NavLink } from "react-router-dom";
import "./Sidebar.css";

export default function Sidebar() {

    const [collapsed, setCollapsed] = useState(false);

    return (
        <aside className={`sidebar ${collapsed ? "collapsed" : ""}`}>

            {/* Sidebar Header */}
            <div className="sidebar-header">

                {!collapsed && <h2>MAS</h2>}

                <button
                    className="sidebar-toggle"
                    onClick={() => setCollapsed(!collapsed)}
                    title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
                >
                    <i className={`pi ${collapsed ? "pi-angle-right" : "pi-angle-left"}`}></i>
                </button>

            </div>

            {/* Navigation */}
            <nav className="sidebar-nav">

                <div className="nav-section">

                    {!collapsed && (
                        <p className="nav-heading">WORKSPACES</p>
                    )}

                    <NavLink to="/dashboard" end title="Home">
                        <i className="pi pi-home"></i>
                        {!collapsed && <span>Home</span>}
                    </NavLink>

                    <NavLink to="/dashboard/paid-media" title="Paid media">
                        <i className="pi pi-chart-line"></i>
                        {!collapsed && <span>Paid media</span>}
                    </NavLink>

                    <NavLink to="/dashboard/organic-search" title="Organic search">
                        <i className="pi pi-search"></i>
                        {!collapsed && <span>Organic search</span>}
                    </NavLink>

                    <NavLink to="/dashboard/creative-production" title="Creative production">
                        <i className="pi pi-palette"></i>
                        {!collapsed && <span>Creative production</span>}
                    </NavLink>

                    <NavLink to="/dashboard/sales-lead-data" title="Sales & lead data">
                        <i className="pi pi-users"></i>
                        {!collapsed && <span>Sales & lead data</span>}
                    </NavLink>

                    <NavLink to="/dashboard/web-tech-data" title="Web tech & data">
                        <i className="pi pi-globe"></i>
                        {!collapsed && <span>Web tech & data</span>}
                    </NavLink>

                    <NavLink to="/dashboard/internal-operations" title="Internal operations">
                        <i className="pi pi-cog"></i>
                        {!collapsed && <span>Internal operations</span>}
                    </NavLink>

                </div>

                {/* Agents */}
                <div className="nav-section">

                    {!collapsed && (
                        <p className="nav-heading">AGENTS</p>
                    )}

                    <NavLink to="/dashboard/search-term-mining" title="Search Term Mining">
                        <i className="pi pi-search-plus"></i>
                        {!collapsed && <span>Search Term Mining</span>}
                    </NavLink>

                    <NavLink to="/dashboard/auction-insights" title="Auction Insights Tracker">
                        <i className="pi pi-chart-bar"></i>
                        {!collapsed && <span>Auction Insights Tracker</span>}
                    </NavLink>

                </div>

            </nav>

            {/* Bottom Account Section */}
            <div className="sidebar-footer">

                {!collapsed && (
                    <p className="nav-heading">ACCOUNT</p>
                )}

                <NavLink
                    to="/dashboard/profile"
                    className="profile-link"
                    title="Profile"
                >

                    <div className="profile-avatar">
                        <i className="pi pi-user"></i>
                    </div>

                    {!collapsed && (
                        <div className="profile-details">
                            <span className="profile-name">Yogesh</span>
                            <span className="profile-subtitle">View profile</span>
                        </div>
                    )}

                </NavLink>

                <NavLink
                    to="/dashboard/settings"
                    title="Settings"
                    className="settings-link"
                >
                    <i className="pi pi-cog"></i>
                    {!collapsed && <span>Settings</span>}
                </NavLink>

            </div>

        </aside>
    );
}
