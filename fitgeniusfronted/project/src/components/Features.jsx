
import React from "react";
import {
    Target,
    Dumbbell,
    ChartNoAxesColumnIncreasing,
    Bot
} from "lucide-react";

import "./Features.css";

function Features() {

    const features = [
        {
            icon: <Target />,
            title: "Personalized Diet Plans",
            description:
                "Get meal plans based on your goals, diet preferences and lifestyle."
        },
        {
            icon: <Dumbbell />,
            title: "Workout Routines",
            description:
                "AI-recommended exercises for weight loss, muscle gain or fitness."
        },
        {
            icon: <ChartNoAxesColumnIncreasing />,
            title: "Track Your Progress",
            description:
                "Monitor your BMI, calories, nutrition and fitness improvement."
        },
        {
            icon: <Bot />,
            title: "AI Fitness Chatbot",
            description:
                "Get instant answers and personalized fitness and diet advice."
        }
    ];

    return (
        <section className="features-section" id="features">

            <div className="features-heading">
                <span>OUR FEATURES</span>
                <h2>
                    Why Choose <span>FitGenius?</span>
                </h2>
                <p>
                    Everything you need to achieve your fitness goals
                    in one intelligent platform.
                </p>
            </div>

            <div className="features-container">

                {features.map((feature, index) => (
                    <div className="feature-card" key={index}>

                        <div className="feature-icon">
                            {feature.icon}
                        </div>

                        <h3>{feature.title}</h3>

                        <p>{feature.description}</p>

                    </div>
                ))}

            </div>

        </section>
    );
}

export default Features;
