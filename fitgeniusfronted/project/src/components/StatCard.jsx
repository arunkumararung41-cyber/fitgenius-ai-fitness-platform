
import React from "react";
import "./StatCard.css";

function StatCard({ title, value, unit, icon: Icon, color, description }) {
    return (
        <div className="stat-card">

            <div className="stat-card-top">
                <div className={`stat-icon ${color}`}>
                    <Icon size={23} />
                </div>
            </div>

            <div className="stat-card-content">
                <p className="stat-title">{title}</p>

                <h2>
                    {value}
                    <span>{unit}</span>
                </h2>

                <p className="stat-description">
                    {description}
                </p>
            </div>

        </div>
    );
}

export default StatCard;
