
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

const workspaces = [
    {
        icon: "pi pi-megaphone",
        title: "Paid media",
        description: "Manage paid advertising campaigns and performance.",
        status: "In progress",
        firstValue: "$12k",
        firstLabel: "Monthly spend",
        secondValue: "3.1k",
        secondLabel: "Total leads",
        footer: "3 tasks · 2 pending approvals",
    },
    {
        icon: "pi pi-search",
        title: "Organic search",
        description: "Improve search visibility and organic traffic.",
        status: "In progress",
        firstValue: "893",
        firstLabel: "Search clicks",
        secondValue: "14.0",
        secondLabel: "Average position",
        footer: "4 tasks · 1 pending approval",
    },
    {
        icon: "pi pi-palette",
        title: "Creative production",
        description: "Manage creative assets and production workflows.",
        status: "In progress",
        firstValue: "12",
        firstLabel: "Active projects",
        secondValue: "8",
        secondLabel: "Completed this month",
        footer: "4 tasks · 2 pending approvals",
    },
    {
        icon: "pi pi-users",
        title: "Sales & lead data",
        description: "Track leads, sales activities and conversions.",
        status: "In progress",
        firstValue: "146",
        firstLabel: "New leads",
        secondValue: "82",
        secondLabel: "Qualified leads",
        footer: "3 tasks · 1 pending approval",
    },
    {
        icon: "pi pi-globe",
        title: "Web tech & data",
        description: "Monitor website performance and data systems.",
        status: "On track",
        firstValue: "1.8s",
        firstLabel: "Page load time",
        secondValue: "2",
        secondLabel: "Open issues",
        footer: "2 tasks · No pending approvals",
    },
    {
        icon: "pi pi-server",
        title: "Internal operations",
        description: "Manage internal systems and operational tasks.",
        status: "In progress",
        firstValue: "6",
        firstLabel: "Active tasks",
        secondValue: "3",
        secondLabel: "Completed tasks",
        footer: "4 tasks · 1 pending approval",
    },
];

const approvals = [
    "SMM link from Display to Search",
    "Approve the new landing page",
    "Approve the banner design",
    "Publish qualified leads report",
    "Review monthly campaign",
];

export default function Dashboard() {
    const navigate = useNavigate();
    const [activeMenu, setActiveMenu] = useState("Home");

    const handleLogout = () => {
        sessionStorage.removeItem("accessToken");
        sessionStorage.removeItem("refreshToken");
        navigate("/login");
    };

    const menuGroups = [
        {
            heading: "WORKSPACES",
            items: [
                { label: "Home", icon: "pi pi-home" },
                { label: "Paid media", icon: "pi pi-megaphone" },
                { label: "Organic search", icon: "pi pi-search" },
                { label: "Creative production", icon: "pi pi-palette" },
                { label: "Sales & lead data", icon: "pi pi-users" },
                { label: "Web tech & data", icon: "pi pi-globe" },
                { label: "Internal operations", icon: "pi pi-server" },
            ],
        },
        {
            heading: "AGENTS",
            items: [
                { label: "Search Term Monitoring", icon: "pi pi-chart-line" },
                { label: "Auction Insights Tracker", icon: "pi pi-chart-bar" },
            ],
        },
    ];

    return (
        <div className="dashboard_layout">

            {/* Sidebar */}
            <aside className="dashboard_sidebar">
                <div className="dashboard_brand">
                    <span className="brand_mark">M</span>
                    <span>MAS</span>
                </div>

                <div className="sidebar_section">
                    {menuGroups.map((group) => (
                        <div className="sidebar_group" key={group.heading}>
                            <p className="sidebar_heading">{group.heading}</p>

                            {group.items.map((item) => (
                                <button
                                    key={item.label}
                                    className={`sidebar_link ${
                                        activeMenu === item.label ? "active" : ""
                                    }`}
                                    onClick={() => setActiveMenu(item.label)}
                                >
                                    <i className={item.icon} />
                                    <span>{item.label}</span>
                                </button>
                            ))}
                        </div>
                    ))}
                </div>

                <div className="sidebar_bottom">
                    <button
                        className="sidebar_link"
                        onClick={() => setActiveMenu("Profile")}
                    >
                        <i className="pi pi-user" />
                        Profile
                    </button>

                    <button
                        className="sidebar_link"
                        onClick={() => setActiveMenu("Settings")}
                    >
                        <i className="pi pi-cog" />
                        Settings
                    </button>

                    <button className="sidebar_user" onClick={handleLogout}>
                        <span className="user_avatar">U</span>
                        <span className="user_details">
                            <strong>User</strong>
                            <small>Log out</small>
                        </span>
                        <i className="pi pi-sign-out" />
                    </button>
                </div>
            </aside>

            {/* Main content */}
            <main className="dashboard_main">

                {/* Topbar */}
                <header className="dashboard_topbar">
                    <div className="breadcrumb">
                        <i className="pi pi-home" />
                        <span>/</span>
                        <span>{activeMenu}</span>
                    </div>

                    <div className="topbar_actions">
                        <div className="dashboard_search">
                            <i className="pi pi-search" />
                            <input placeholder="Search anything..." />
                            <span>Ctrl K</span>
                        </div>

                        <button className="icon_button">
                            <i className="pi pi-bell" />
                        </button>

                        <button className="topbar_profile">
                            <span className="user_avatar">U</span>
                            User
                            <i className="pi pi-angle-down" />
                        </button>
                    </div>
                </header>

                {/* Dashboard content */}
                <div className="dashboard_content">

                    <section className="welcome_section">
                        <div>
                            <h1>Good afternoon, User</h1>
                            <p>
                                Here's what's happening across your workspaces today.
                            </p>
                        </div>

                        <div className="welcome_actions">
                            <button className="secondary_button">
                                <i className="pi pi-filter" /> Filter
                            </button>
                            <button className="dark_button">
                                <i className="pi pi-plus" /> New sign-off task
                            </button>
                        </div>
                    </section>

                    {/* Statistics */}
                    <section className="stats_grid">
                        <div className="stat_card stat_dark">
                            <span>Sign-offs waiting</span>
                            <h2>14</h2>
                            <small>4 tasks need your attention</small>
                        </div>

                        <div className="stat_card">
                            <span>Approved requests</span>
                            <h2>20</h2>
                            <small>Across all workspaces</small>
                        </div>

                        <div className="stat_card">
                            <span>Active workflows</span>
                            <h2>25</h2>
                            <small>Currently in progress</small>
                        </div>

                        <div className="stat_card">
                            <span>Open alerts</span>
                            <h2>3</h2>
                            <small>Require attention</small>
                        </div>
                    </section>

                    {/* Workspace section */}
                    <section className="workspace_section">
                        <div className="section_title">
                            <h2>Workspaces</h2>

                            <div className="workspace_filters">
                                <button className="filter_active">All</button>
                                <button>Needs sign-off</button>
                                <button>Recently active</button>
                            </div>
                        </div>

                        <div className="dashboard_columns">

                            <div className="workspace_grid">
                                {workspaces.map((workspace) => (
                                    <article
                                        className="workspace_card"
                                        key={workspace.title}
                                        onClick={() => setActiveMenu(workspace.title)}
                                    >
                                        <div className="workspace_card_top">
                                            <span className="workspace_icon">
                                                <i className={workspace.icon} />
                                            </span>

                                            <span
                                                className={`status_tag ${
                                                    workspace.status === "On track"
                                                        ? "status_green"
                                                        : ""
                                                }`}
                                            >
                                                {workspace.status}
                                            </span>
                                        </div>

                                        <h3>{workspace.title}</h3>
                                        <p>{workspace.description}</p>

                                        <div className="workspace_metrics">
                                            <div>
                                                <strong>{workspace.firstValue}</strong>
                                                <small>{workspace.firstLabel}</small>
                                            </div>

                                            <div>
                                                <strong>{workspace.secondValue}</strong>
                                                <small>{workspace.secondLabel}</small>
                                            </div>
                                        </div>

                                        <div className="workspace_footer">
                                            <span>{workspace.footer}</span>
                                            <i className="pi pi-angle-right" />
                                        </div>
                                    </article>
                                ))}
                            </div>

                            {/* Right panel */}
                            <aside className="dashboard_right">

                                <div className="right_panel">
                                    <div className="panel_heading">
                                        <div>
                                            <h3>Needs your sign-off</h3>
                                            <p>Tasks waiting for your approval</p>
                                        </div>
                                        <button className="more_button">
                                            <i className="pi pi-ellipsis-h" />
                                        </button>
                                    </div>

                                    <div className="approval_list">
                                        {approvals.map((task, index) => (
                                            <button
                                                className="approval_item"
                                                key={task}
                                            >
                                                <span
                                                    className={`approval_dot dot_${index}`}
                                                />
                                                <span>{task}</span>
                                                <i className="pi pi-angle-right" />
                                            </button>
                                        ))}
                                    </div>

                                    <button className="view_all">
                                        View all sign-offs
                                        <i className="pi pi-arrow-right" />
                                    </button>
                                </div>

                                <div className="right_panel">
                                    <div className="panel_heading">
                                        <div>
                                            <h3>Agents</h3>
                                            <p>2 agents are monitoring</p>
                                        </div>
                                    </div>

                                    <div className="agent_item">
                                        <span className="agent_icon">
                                            <i className="pi pi-chart-line" />
                                        </span>
                                        <div>
                                            <strong>Search Term Monitoring</strong>
                                            <small>
                                                <span className="online_dot" /> Running
                                            </small>
                                        </div>
                                        <i className="pi pi-angle-right" />
                                    </div>

                                    <div className="agent_item">
                                        <span className="agent_icon">
                                            <i className="pi pi-chart-bar" />
                                        </span>
                                        <div>
                                            <strong>Auction Insights Tracker</strong>
                                            <small>
                                                <span className="online_dot" /> Running
                                            </small>
                                        </div>
                                        <i className="pi pi-angle-right" />
                                    </div>
                                </div>

                            </aside>
                        </div>
                    </section>
                </div>
            </main>
        </div>
    );
}
