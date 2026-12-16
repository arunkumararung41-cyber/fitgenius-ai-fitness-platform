
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Activity, Menu, X } from "lucide-react";
import "./Navbar.css";

function Navbar() {

    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = () => setMenuOpen(false);

    return (
        <nav className="navbar">

            {/* Logo */}
            <Link to="/" className="navbar-logo" onClick={closeMenu}>
                <div className="logo-icon">
                    <Activity size={25} />
                </div>
                <span>Fit<span className="logo-highlight">Genius</span></span>
            </Link>

            {/* Navigation Links */}
            <div className={`nav-links ${menuOpen ? "active" : ""}`}>

                <Link to="/" onClick={closeMenu}>Home</Link>
                <a href="#features" onClick={closeMenu}>Features</a>
                <a href="#about" onClick={closeMenu}>About</a>
                <a href="#contact" onClick={closeMenu}>Contact</a>

                <div className="mobile-buttons">
                    <Link to="/login" className="login-btn" onClick={closeMenu}>
                        Login
                    </Link>

                    <Link to="/register" className="signup-btn" onClick={closeMenu}>
                        Get Started
                    </Link>
                </div>

            </div>

            {/* Desktop Buttons */}
            <div className="nav-buttons">
                <Link to="/login" className="login-btn">
                    Login
                </Link>

                <Link to="/register" className="signup-btn">
                    Get Started
                </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
                className="menu-toggle"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle navigation"
                aria-expanded={menuOpen}
            >
                {menuOpen ? <X size={27} /> : <Menu size={27} />}
            </button>

        </nav>
    );
}

export default Navbar;
