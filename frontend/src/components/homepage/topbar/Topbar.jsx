
import { useState, useEffect } from "react";
import Notifications from "../../../assets/homepage/Notifications.png";
import "./Topbar.css";

export default function Topbar() {

    const [currentDate, setCurrentDate] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentDate(new Date());
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    const formattedDate = new Intl.DateTimeFormat(
        navigator.language || "en-US",
        {
            weekday: "short",
            month: "short",
            day: "2-digit",
        }
    ).format(currentDate);

    return (
        <header className="topbar">

            <div className="topbar-breadcrumb">
                <i className="pi pi-home"></i>
                <span>Home</span>
            </div>

            <div className="topbar-actions">

                <div className="topbar-search">
                    <i className="pi pi-search search-icon"></i>

                    <input
                        type="search"
                        placeholder="Search or jump to..."
                    />

                    <span className="search-shortcut">
                        Ctrl K
                    </span>
                </div>

                <button className="notification-button">
                    <img src={Notifications} alt="Notifications" />
                </button>

                <span className="current-date">
                    {formattedDate}
                </span>

            </div>

        </header>
    );
}
