
import React from "react";
import { NavLink } from "react-router-dom";
import {
    Activity,
    LayoutDashboard,
    UserRound,
    Utensils,
    Dumbbell,
    ChartNoAxesCombined,
    Settings,
    LogOut
} from "lucide-react";
import "./Sidebar.css"
function Sidebar({ onLogout }) {

    const menuItems = [
        {
            name: "Dashboard",
            path: "/dashboard",
            icon: LayoutDashboard
        },
        {
            name: "My Profile",
            path: "/profile",
            icon: UserRound
        },
        {
            name: "Nutrition",
            path: "/nutrition",
            icon: Utensils
        },
        {
            name: "Workouts",
            path: "/workouts",
            icon: Dumbbell
        },
        {
            name: "My Progress",
            path: "/progress",
            icon: ChartNoAxesCombined
        },
        {
            name: "Settings",
            path: "/settings",
            icon: Settings
        }
    ];

    return (
        <aside className="dashboard-sidebar">

            <div className="sidebar-logo">
                <Activity size={30} />
                <h2>Fit<span>Genius</span></h2>
            </div>

            <div className="sidebar-menu">
                <p className="sidebar-heading">MENU</p>

                {menuItems.map((item) => {
                    const Icon = item.icon;

                    return (
                        <NavLink
                            key={item.name}
                            to={item.path}
                            end={item.path === "/dashboard"}
                            className={({ isActive }) =>
                                `sidebar-link ${isActive ? "active" : ""}`
                            }
                        >
                            <Icon size={20} />
                            <span>{item.name}</span>
                        </NavLink>
                    );
                })}
            </div>

            <div className="sidebar-bottom">
                <button
                    className="sidebar-logout"
                    onClick={onLogout}
                >
                    <LogOut size={20} />
                    <span>Logout</span>
                </button>
            </div>

        </aside>
    );
}

export default Sidebar;
