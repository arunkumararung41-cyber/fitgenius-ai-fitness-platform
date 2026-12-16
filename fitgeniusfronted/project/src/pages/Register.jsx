
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    User,
    Mail,
    Lock,
    Eye,
    EyeOff,
    Activity,
    ArrowRight
} from "lucide-react";
import { registerUser } from "../services/authService";
import "./Auth.css";

function Register() {
    const navigate = useNavigate();

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        password: "",
        confirmPassword: ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

        setError("");
        setSuccess("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");

        if (formData.password !== formData.confirmPassword) {
            setError("Passwords do not match!");
            return;
        }

        if (formData.password.length < 8) {
            setError("Password must contain at least 8 characters.");
            return;
        }

        try {
            setLoading(true);

            // Data matching Spring Boot RegisterRequest
            const userData = {
                name: formData.fullName.trim(),
                email: formData.email.trim(),
                password: formData.password
            };

            // Call Spring Boot registration API
            const response = await registerUser(userData);

            console.log("Registration Successful:", response);

            setSuccess("Registration successful! Please login.");

            setFormData({
                fullName: "",
                email: "",
                password: "",
                confirmPassword: ""
            });

            setTimeout(() => {
                navigate("/login");
            }, 1500);

        } catch (err) {
            console.error("Registration Error:", err);

            setError(
                err.response?.data?.message ||
                err.response?.data?.error ||
                "Registration failed. Please try again."
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">

            {/* LEFT BANNER */}
            <div className="auth-banner">

                <Link to="/" className="auth-logo">
                    <Activity size={30} />
                    <span>Fit<span>Genius</span></span>
                </Link>

                <div className="auth-banner-content">

                    <span className="auth-tagline">
                        START YOUR TRANSFORMATION
                    </span>

                    <h1>
                        A Better You
                        <span> Starts Today.</span>
                    </h1>

                    <p>
                        Create your FitGenius account and take the
                        first step towards a healthier, stronger
                        and more confident lifestyle.
                    </p>

                    <div className="auth-banner-image">
                        <img
                            src="https://imgs.search.brave.com/vOf7JPmuOoq6JcqTuL_62fxlzmF6B_2FhKFPQq_N8bo/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlem4u/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wNzkv/NjIzLzI0OS9zbWFs/bC9maXQtbWFuLWxp/ZnRpbmctaGVhdnkt/ZHVtYmJlbGxzLWlu/LWd5bS1mcmVlLXBo/b3RvLmpwZw"
                            alt="Person exercising in a gym"
                        />
                    </div>

                </div>

                <p className="auth-banner-footer">
                    Your goals. Your journey. Your transformation.
                </p>

            </div>

            {/* RIGHT REGISTRATION FORM */}
            <div className="auth-form-side">

                <div className="auth-form-container">

                    <Link to="/" className="auth-mobile-logo">
                        <Activity size={27} />
                        Fit<span>Genius</span>
                    </Link>

                    <div className="auth-heading">
                        <h2>Create Account</h2>
                        <p>Join FitGenius and start your fitness journey.</p>
                    </div>

                    <form onSubmit={handleSubmit}>

                        {/* FULL NAME */}
                        <div className="auth-input-group">
                            <label htmlFor="fullName">Full Name</label>

                            <div className="auth-input-wrapper">
                                <User size={19} />

                                <input
                                    id="fullName"
                                    type="text"
                                    name="fullName"
                                    placeholder="Enter your full name"
                                    value={formData.fullName}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>

                        {/* EMAIL */}
                        <div className="auth-input-group">
                            <label htmlFor="registerEmail">Email Address</label>

                            <div className="auth-input-wrapper">
                                <Mail size={19} />

                                <input
                                    id="registerEmail"
                                    type="email"
                                    name="email"
                                    placeholder="Enter your email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>

                        {/* PASSWORD */}
                        <div className="auth-input-group">
                            <label htmlFor="registerPassword">Password</label>

                            <div className="auth-input-wrapper">
                                <Lock size={19} />

                                <input
                                    id="registerPassword"
                                    type={showPassword ? "text" : "password"}
                                    name="password"
                                    placeholder="Create a password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    minLength={8}
                                    required
                                />

                                <button
                                    type="button"
                                    className="password-toggle"
                                    onClick={() => setShowPassword(!showPassword)}
                                    aria-label="Toggle password visibility"
                                >
                                    {showPassword
                                        ? <EyeOff size={19} />
                                        : <Eye size={19} />
                                    }
                                </button>
                            </div>
                        </div>

                        {/* CONFIRM PASSWORD */}
                        <div className="auth-input-group">
                            <label htmlFor="confirmPassword">
                                Confirm Password
                            </label>

                            <div className="auth-input-wrapper">
                                <Lock size={19} />

                                <input
                                    id="confirmPassword"
                                    type={showConfirmPassword ? "text" : "password"}
                                    name="confirmPassword"
                                    placeholder="Confirm your password"
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    minLength={8}
                                    required
                                />

                                <button
                                    type="button"
                                    className="password-toggle"
                                    onClick={() =>
                                        setShowConfirmPassword(!showConfirmPassword)
                                    }
                                    aria-label="Toggle confirm password visibility"
                                >
                                    {showConfirmPassword
                                        ? <EyeOff size={19} />
                                        : <Eye size={19} />
                                    }
                                </button>
                            </div>
                        </div>

                        {/* ERROR MESSAGE */}
                        {error && (
                            <p className="auth-error">{error}</p>
                        )}

                        {/* SUCCESS MESSAGE */}
                        {success && (
                            <p className="auth-success">{success}</p>
                        )}

                        {/* SUBMIT BUTTON */}
                        <button
                            type="submit"
                            className="auth-submit"
                            disabled={loading}
                        >
                            {loading ? "Creating Account..." : "Create Account"}
                            {!loading && <ArrowRight size={19} />}
                        </button>

                    </form>

                    <p className="auth-switch">
                        Already have an account?
                        <Link to="/login"> Login</Link>
                    </p>

                    <p className="auth-back-home">
                        <Link to="/">← Back to Home</Link>
                    </p>

                </div>
            </div>
        </div>
    );
}

export default Register;
