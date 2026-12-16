
import React from "react";
import {
    ResponsiveContainer,
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip
} from "recharts";

import { TrendingUp, Clock, Footprints } from "lucide-react";
import "./ActivityChart.css";

function ActivityChart() {

    const activityData = [
        { day: "Mon", calories: 320 },
        { day: "Tue", calories: 450 },
        { day: "Wed", calories: 380 },
        { day: "Thu", calories: 520 },
        { day: "Fri", calories: 420 },
        { day: "Sat", calories: 600 },
        { day: "Sun", calories: 480 }
    ];

    const weeklyWalkingHours = 6;

    return (
        <section className="activity-chart-card">

            <div className="activity-chart-header">
                <div>
                    <h2>Weekly Activity</h2>
                    <p>Track your fitness activity this week</p>
                </div>

                <div className="activity-chart-icon">
                    <TrendingUp size={22} />
                </div>
            </div>

            {/* WALKING SUMMARY */}
            <div className="walking-summary">

                <div className="walking-icon">
                    <Footprints size={25} />
                </div>

                <div className="walking-info">
                    <h3>{weeklyWalkingHours} Hours</h3>
                    <p>You walked an average of 6 hours this week.</p>
                </div>

                <div className="walking-clock">
                    <Clock size={22} />
                </div>

            </div>

            {/* ACTIVITY CHART */}
            <div className="activity-chart-container">

                <h3 className="chart-title">Calories Burned</h3>

                <ResponsiveContainer width="100%" height={280}>
                    <AreaChart data={activityData}>

                        <defs>
                            <linearGradient
                                id="greenGradient"
                                x1="0"
                                y1="0"
                                x2="0"
                                y2="1"
                            >
                                <stop
                                    offset="0%"
                                    stopColor="#22c55e"
                                    stopOpacity={0.3}
                                />
                                <stop
                                    offset="100%"
                                    stopColor="#22c55e"
                                    stopOpacity={0.02}
                                />
                            </linearGradient>
                        </defs>

                        <CartesianGrid
                            strokeDasharray="3 3"
                            vertical={false}
                            stroke="#e5eee7"
                        />

                        <XAxis
                            dataKey="day"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: "#87958b", fontSize: 12 }}
                        />

                        <YAxis
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: "#87958b", fontSize: 12 }}
                        />

                        <Tooltip />

                        <Area
                            type="monotone"
                            dataKey="calories"
                            stroke="#15803d"
                            strokeWidth={3}
                            fill="url(#greenGradient)"
                            activeDot={{ r: 6 }}
                        />

                    </AreaChart>
                </ResponsiveContainer>

            </div>

        </section>
    );
}

export default ActivityChart;
