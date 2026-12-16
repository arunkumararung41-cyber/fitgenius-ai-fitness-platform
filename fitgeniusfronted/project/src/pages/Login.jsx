
import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
    Activity,
    Mail,
    Lock,
    Eye,
    EyeOff,
    ArrowRight
} from "lucide-react";
import "./Auth.css";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../services/authService";

function Login() {
    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };


    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");

        try {
            setLoading(true);

            const response = await loginUser(formData);

            // Save authentication details
            localStorage.setItem("accessToken", response.accessToken);
            localStorage.setItem("tokenType", response.tokenType);
            localStorage.setItem("email", response.email);
            localStorage.setItem("roles", JSON.stringify(response.roles));

            // Navigate after successful login
            navigate("/dashboard");

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Invalid email or password. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };


    return (
        <div className="auth-page">

            {/* LEFT SIDE */}
            <div className="auth-banner">
                <Link to="/" className="auth-logo">
                    <Activity size={30} />
                    <span>Fit<span>Genius</span></span>
                </Link>

                <div className="auth-banner-content">
                    <span className="auth-tagline">YOUR FITNESS JOURNEY STARTS HERE</span>

                    <h1>
                        Build a Healthier
                        <span> Stronger You.</span>
                    </h1>

                    <p>
                        Your personal fitness and nutrition companion.
                        Stay consistent, track your progress and achieve
                        your health goals with FitGenius.
                    </p>

                    <div className="auth-banner-image">
                        <img
                            src="https://imgs.search.brave.com/OZzQBNfyllgYZEKJPlqhqdjgtwxLD97CPOJny0SdG6s/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMjIx/NjYyNTUwMC9waG90/by9oYXBweS1mZW1h/bGUtYXRobGV0ZS1k/b2luZy1zcXVhdHMt/d2hpbGUtaGF2aW5n/LXdlaWdodC10cmFp/bmluZy1pbi1hLWd5/bS5qcGc_cz02MTJ4/NjEyJnc9MCZrPTIw/JmM9UlRURjJxZEZw/Ni0yNEJhb0hKTDZN/VEhkU2tUd3JIeXpQ/b2ZmZmRDelBrZz0"
                            alt="Modern fitness gym"
                        />
                    </div>
                </div>

                <p className="auth-banner-footer">
                    Small steps every day lead to big results.
                </p>
            </div>

            {/* RIGHT SIDE */}
            <div className="auth-form-side">

                <div className="auth-form-container">

                    <Link to="/" className="auth-mobile-logo">
                        <Activity size={27} />
                        Fit<span>Genius</span>
                    </Link>

                    <div className="auth-heading">
                        <h2>Welcome Back!</h2>
                        <p>Enter your details to access your account.</p>
                    </div>

                    <form onSubmit={handleSubmit}>

                        <div className="auth-input-group">
                            <label htmlFor="email">Email Address</label>

                            <div className="auth-input-wrapper">
                                <Mail size={19} />
                                <input
                                    id="email"
                                    type="email"
                                    name="email"
                                    placeholder="Enter your email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>

                        <div className="auth-input-group">
                            <label htmlFor="password">Password</label>

                            <div className="auth-input-wrapper">
                                <Lock size={19} />
                                <input
                                    id="password"
                                    type={showPassword ? "text" : "password"}
                                    name="password"
                                    placeholder="Enter your password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    required
                                    minLength={6}
                                />

                                <button
                                    type="button"
                                    className="password-toggle"
                                    onClick={() => setShowPassword(!showPassword)}
                                    aria-label={showPassword ? "Hide password" : "Show password"}
                                >
                                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                                </button>
                            </div>
                        </div>

                        <div className="auth-options">
                            <label className="remember-me">
                                <input type="checkbox" />
                                <span>Remember me</span>
                            </label>

                            <Link to="/forgot-password">
                                Forgot password?
                            </Link>
                        </div>
                        {error && <p className="auth-error">{error}</p>}
                        <button
                            type="submit"
                            className="auth-submit"
                            disabled={loading}
                        >
                            {loading ? "Logging in..." : "Login to Account"}
                            {!loading && <ArrowRight size={19} />}
                        </button>

                    </form>

                    <p className="auth-switch">
                        Don't have an account?
                        <Link to="/register"> Create Account</Link>
                    </p>

                    <p className="auth-back-home">
                        <Link to="/">← Back to Home</Link>
                    </p>

                </div>
            </div>
        </div>
    );
}

export default Login;
