
import React from "react";
import {
    Activity,
    ArrowRight
} from "lucide-react";
import "./Footer.css";

function Footer() {
    return (
        <footer className="footer">

            <div className="footer-container">

                {/* BRAND SECTION */}
                <div className="footer-brand">

                    <a href="#home" className="footer-logo">
                        <Activity size={30} />
                        <span>Fit<span>Genius</span></span>
                    </a>

                    <p>
                        Your personal AI-powered fitness and nutrition
                        companion. Build healthy habits, track progress
                        and achieve your fitness goals.
                        <div className="footer-socials">
                            <a href="https://www.facebook.com/" target="_blank" rel="noreferrer">f</a>

                            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">◎</a>

                            <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">in</a>

                            <a href="https://twitter.com/" target="_blank" rel="noreferrer">𝕏</a>
                        </div>
                    </p>
                </div>

                {/* QUICK LINKS */}
                <div className="footer-links">
                    <h3>Quick Links</h3>
                    <a href="#home">Home</a>
                    <a href="#features">Features</a>
                    <a href="#about">About Us</a>
                    <a href="#contact">Contact</a>
                </div>

                {/* OUR SERVICES */}
                <div className="footer-links">
                    <h3>Our Services</h3>
                    <a href="#features">Diet Planning</a>
                    <a href="#features">Workout Plans</a>
                    <a href="#features">Progress Tracking</a>
                    <a href="#features">AI Fitness Assistant</a>
                </div>

                {/* NEWSLETTER */}
                <div className="footer-newsletter">
                    <h3>Stay Connected</h3>

                    <p>
                        Start your journey towards a healthier
                        and stronger lifestyle.
                    </p>

                    <a href="#contact" className="footer-contact-link">
                        Get in Touch <ArrowRight size={17} />
                    </a>
                </div>

            </div>

            <div className="footer-bottom">
                <p>
                    © {new Date().getFullYear()} FitGenius.
                    All rights reserved.
                </p>

                <p>Designed with ❤️ for a healthier lifestyle.</p>
            </div>

        </footer>
    );
}

export default Footer;
