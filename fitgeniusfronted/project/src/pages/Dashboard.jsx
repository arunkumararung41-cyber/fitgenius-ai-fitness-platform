
import React from "react";
import { useNavigate } from "react-router-dom";
import {
    Activity,
    Flame,
    Weight,
    Footprints
} from "lucide-react";

import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import StatCard from "../components/StatCard";

import "./Dashboard.css";
import NutritionCard from "../components/NutritionCard";
import ActivityChart from "../components/ActivityChart";
import { useEffect, useState } from "react";
import { getDailyNutrition } from "../services/nutritionService";

function Dashboard() {
    const [nutrition, setNutrition] = useState(null);
    const [nutritionLoading, setNutritionLoading] = useState(true);

    useEffect(() => {
        const fetchNutrition = async () => {
            try {
                const data = await getDailyNutrition();
                setNutrition(data);
            } catch (error) {
                console.error("Failed to fetch nutrition:", error);
            } finally {
                setNutritionLoading(false);
            }
        };

        fetchNutrition();
    }, []);

    const navigate = useNavigate();

    const email = localStorage.getItem("email");

    const userName = email
        ? email.split("@")[0]
        : "User";

    const handleLogout = () => {
        localStorage.removeItem("accessToken");
        localStorage.removeItem("tokenType");
        localStorage.removeItem("email");
        localStorage.removeItem("roles");

        navigate("/login", { replace: true });
    };

    return (
        <div className="dashboard-layout">

            {/* SIDEBAR */}
            <Sidebar onLogout={handleLogout} />

            {/* MAIN CONTENT */}
            <main className="dashboard-main">

                <Topbar />

                <div className="dashboard-content">

                    {/* WELCOME SECTION */}
                    <section className="dashboard-welcome">
                        <div>
                            <h1>
                                Welcome back, {userName}! 👋
                            </h1>

                            <p>
                                Track your fitness journey and stay
                                consistent with your goals.
                            </p>
                        </div>

                        <div className="welcome-date">
                            <Activity size={18} />
                            <span>Your Fitness Journey</span>
                        </div>
                    </section>

                    {/* STATISTICS */}
                    <section className="dashboard-stats">

                        <StatCard
                            title="Body Mass Index"
                            value="22.5"
                            unit="BMI"
                            icon={Activity}
                            color="green"
                            description="Normal weight range"
                        />

                        <StatCard
                            title="Daily Calories"
                            value="2,200"
                            unit="kcal"
                            icon={Flame}
                            color="orange"
                            description="Daily calorie target"
                        />

                        <StatCard
                            title="Current Weight"
                            value="68"
                            unit="kg"
                            icon={Weight}
                            color="blue"
                            description="Your current body weight"
                        />

                        <StatCard
                            title="Daily Steps"
                            value="6,500"
                            unit="steps"
                            icon={Footprints}
                            color="purple"
                            description="Your daily activity"
                        />

                    </section>
                    {nutritionLoading ? (
                        <p>Loading nutrition data...</p>
                    ) : (
                        <NutritionCard summary={nutrition} />
                    )}
                    <ActivityChart />
                </div>

            </main>

        </div>
    );
}

export default Dashboard;
