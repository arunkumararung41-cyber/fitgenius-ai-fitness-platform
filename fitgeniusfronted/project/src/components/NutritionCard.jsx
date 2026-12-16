
import React from "react";
import { Flame, Beef, Wheat, Droplet } from "lucide-react";
import "./NutritionCard.css";

function NutritionCard({ summary, calorieTarget, macroTargets = {} }) {

    if (!summary) {
        return (
            <section className="nutrition-card">
                <p>Nutrition data is not available yet.</p>
            </section>
        );
    }

    const calories = Number(summary.totalCalories || 0);
    const protein = Number(summary.totalProtein || 0);
    const carbs = Number(summary.totalCarbohydrates || 0);
    const fats = Number(summary.totalFat || 0);

    const calorieProgress = calorieTarget > 0
        ? Math.min((calories / calorieTarget) * 100, 100)
        : 0;

    const nutrition = [
        {
            name: "Protein",
            consumed: protein,
            target: macroTargets.protein,
            icon: Beef,
            color: "protein"
        },
        {
            name: "Carbohydrates",
            consumed: carbs,
            target: macroTargets.carbs,
            icon: Wheat,
            color: "carbs"
        },
        {
            name: "Fats",
            consumed: fats,
            target: macroTargets.fats,
            icon: Droplet,
            color: "fats"
        }
    ];

    return (
        <section className="nutrition-card">

            <div className="nutrition-header">
                <div>
                    <h2>Daily Nutrition</h2>
                    <p>
                        Food entries: {summary.totalFoodEntries ?? 0}
                    </p>
                </div>

                <div className="nutrition-icon">
                    <Flame size={23} />
                </div>
            </div>

            {/* CALORIES */}
            <div className="calorie-section">

                <div className="calorie-heading">
                    <h3>Daily Calories</h3>
                    <p>Your daily calorie intake</p>
                </div>

                <div
                    className="calorie-circle"
                    style={{
                        "--progress": `${calorieProgress}%`
                    }}
                >
                    <div className="calorie-circle-inner">
                        <Flame size={25} />
                        <h2>{calories.toFixed(0)}</h2>
                        <p>kcal consumed</p>
                    </div>
                </div>

                {calorieTarget > 0 ? (
                    <>
                        <div className="calorie-target">
                            <div>
                                <span className="target-dot consumed-dot"></span>
                                Consumed
                                <strong>{calories.toFixed(0)} kcal</strong>
                            </div>

                            <div>
                                <span className="target-dot remaining-dot"></span>
                                Remaining
                                <strong>
                                    {Math.max(calorieTarget - calories, 0).toFixed(0)} kcal
                                </strong>
                            </div>
                        </div>

                        <p className="calorie-goal">
                            Daily Goal: {calorieTarget} kcal
                        </p>
                    </>
                ) : (
                    <p className="calorie-goal">
                        Daily calorie goal not configured
                    </p>
                )}

            </div>

            {/* MACRONUTRIENTS */}
            <div className="macro-section">

                <h3>Macronutrients</h3>

                {nutrition.map((item) => {
                    const Icon = item.icon;

                    const progress = item.target > 0
                        ? Math.min((item.consumed / item.target) * 100, 100)
                        : 0;

                    return (
                        <div className="macro-item" key={item.name}>

                            <div className="macro-info">
                                <div className="macro-name">
                                    <Icon size={18} />
                                    <span>{item.name}</span>
                                </div>

                                <span>
                                    {item.consumed.toFixed(1)} g
                                    {item.target > 0 &&
                                        ` / ${item.target} g`
                                    }
                                </span>
                            </div>

                            <div className="macro-progress">
                                <div
                                    className={`macro-progress-fill ${item.color}`}
                                    style={{ width: `${progress}%` }}
                                />
                            </div>

                        </div>
                    );
                })}

            </div>

            <p className="nutrition-date">
                Date: {summary.date || "Today"}
            </p>

        </section>
    );
}

export default NutritionCard;
