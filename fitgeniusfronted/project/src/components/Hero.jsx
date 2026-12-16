
import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Play, Sparkles, Dumbbell, ChartNoAxesColumnIncreasing, Bot } from "lucide-react";
import "./Hero.css";
import heroImage from "../assets/fitness-hero.png";
function Hero() {
    return (
        <section className="hero">

            <div className="hero-content">

                <div className="hero-badge">
                    <Sparkles size={17} />
                    AI-Powered Fitness & Diet Assistant
                </div>

                <h1>
                    Your Personalized
                    <span> Fitness </span>
                    & Diet Companion
                </h1>

                <p>
                    Achieve your health goals with AI-powered diet plans,
                    workout routines, nutrition tracking, and progress
                    analysis — all in one place.
                </p>

                <div className="hero-buttons">
                    <Link to="/register" className="hero-primary">
                        Get Started Free <ArrowRight size={19} />
                    </Link>

                    <a href="#features" className="hero-secondary">
                        <Play size={18} /> Explore Features
                    </a>
                </div>

                <div className="hero-highlights">
                    <div>
                        <Dumbbell />
                        <span>Personalized Plans</span>
                    </div>

                    <div>
                        <ChartNoAxesColumnIncreasing />
                        <span>Track Progress</span>
                    </div>

                    <div>
                        <Bot />
                        <span>AI Fitness Coach</span>
                    </div>
                </div>

            </div>

            <div className="hero-image">
                <img
                    src={heroImage}
                    alt="FitGenius fitness companions"
                />

                <div className="floating-card bmi-card">
                    <span>BMI</span>
                    <strong>22.4</strong>
                    <small>Normal</small>
                </div>

                <div className="floating-card calorie-card">
                    <span>Daily Calories</span>
                    <strong>1,950 kcal</strong>
                </div>
              
            </div>

        </section>
    );
}

export default Hero;
