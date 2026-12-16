
import React from "react";
import {
    CheckCircle,
    HeartPulse,
    Target,
    Brain,
    Activity,
    Sparkles
} from "lucide-react";
import "./About.css";

function About() {
    const benefits = [
        "Personalized fitness and diet recommendations",
        "Track daily calories and nutrition",
        "Monitor your fitness progress",
        "Get guidance from an AI fitness assistant"
    ];

    return (
        <section className="about-section" id="about">

            {/* LEFT CONTENT */}
            <div className="about-content">

                <span className="about-label">
                    <Sparkles size={16} />
                    ABOUT FITGENIUS
                </span>

                <h2>
                    Transform Your Body.
                    <span> Improve Your Lifestyle.</span>
                </h2>

                <p className="about-description">
                    FitGenius is your personal AI-powered fitness and
                    nutrition companion. We combine smart technology
                    with personalized guidance to help you build
                    healthier habits and achieve your fitness goals.
                </p>

                <div className="about-benefits">
                    {benefits.map((benefit, index) => (
                        <div className="benefit-item" key={index}>
                            <CheckCircle size={20} />
                            <span>{benefit}</span>
                        </div>
                    ))}
                </div>

                <div className="about-stats">

                    <div className="about-stat">
                        <Target size={26} />
                        <div>
                            <h3>Personalized</h3>
                            <p>Fitness Plans</p>
                        </div>
                    </div>

                    <div className="about-stat">
                        <Brain size={26} />
                        <div>
                            <h3>AI Powered</h3>
                            <p>Smart Assistance</p>
                        </div>
                    </div>

                    <div className="about-stat">
                        <Activity size={26} />
                        <div>
                            <h3>Progress</h3>
                            <p>Health Tracking</p>
                        </div>
                    </div>

                </div>

                <a href="#features" className="about-button">
                    Explore Features
                </a>

            </div>

            {/* RIGHT IMAGE */}
            <div className="about-image-wrapper">

                <div className="about-image">
                    <img
                        src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1000"
                        alt="Fitness training at a modern gym"
                    />
                </div>

                <div className="about-floating-card">
                    <div className="floating-icon">
                        <HeartPulse size={25} />
                    </div>

                    <div>
                        <h4>Your Health Matters</h4>
                        <p>Small steps. Big results.</p>
                    </div>
                </div>

                <div className="about-ai-badge">
                    <Sparkles size={18} />
                    <span>Powered by AI</span>
                </div>

            </div>

        </section>
    );
}

export default About;
