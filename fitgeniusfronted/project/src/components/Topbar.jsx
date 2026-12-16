
import React from "react";
import { Bell, Search, UserCircle } from "lucide-react";
import "./Topbar.css";

function Topbar() {
    const email = localStorage.getItem("email");

    const userName = email
        ? email.split("@")[0]
        : "User";

    return (
        <header className="dashboard-topbar">

            <div className="topbar-search">
                <Search size={19} />
                <input
                    type="text"
                    placeholder="Search anything..."
                />
            </div>

            <div className="topbar-right">

                <button className="notification-button">
                    <Bell size={21} />
                    <span className="notification-dot"></span>
                </button>

                <div className="topbar-profile">
                    <div className="profile-avatar">
                        <UserCircle size={28} />
                    </div>

                    <div className="profile-info">
                        <h4>{userName}</h4>
                        <p>Fitness Member</p>
                    </div>
                </div>

            </div>

        </header>
    );
}

export default Topbar;
