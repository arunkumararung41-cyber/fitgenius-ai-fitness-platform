
import React, { useState } from "react";
import {
    Mail,
    Phone,
    MapPin,
    Send,
    MessageCircle
} from "lucide-react";
import "./Contact.css";

function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        console.log("Contact Form Data:", formData);
        alert("Thank you! Your message has been submitted.");

        setFormData({
            name: "",
            email: "",
            subject: "",
            message: ""
        });
    };

    return (
        <section className="contact-section" id="contact">

            <div className="contact-heading">
                <span>GET IN TOUCH</span>
                <h2>Let's Talk About Your <span>Fitness Goals</span></h2>
                <p>
                    Have questions or need help? We'd love to hear from you.
                    Send us a message and let's start your fitness journey.
                </p>
            </div>

            <div className="contact-container">

                {/* LEFT CONTACT INFORMATION */}
                <div className="contact-info">

                    <h3>Contact Information</h3>
                    <p>
                        We're here to support you on your journey
                        towards a healthier lifestyle.
                    </p>

                    <div className="contact-info-item">
                        <Mail />
                        <div>
                            <h4>Email</h4>
                            <p>support@fitgenius.com</p>
                        </div>
                    </div>

                    <div className="contact-info-item">
                        <Phone />
                        <div>
                            <h4>Phone</h4>
                            <p>+91 98765 43210</p>
                        </div>
                    </div>

                    <div className="contact-info-item">
                        <MapPin />
                        <div>
                            <h4>Location</h4>
                            <p>Bengaluru, Karnataka, India</p>
                        </div>
                    </div>

                    <div className="contact-message">
                        <MessageCircle size={30} />
                        <h4>We're happy to help!</h4>
                        <p>Reach out to us whenever you need assistance.</p>
                    </div>

                </div>

                {/* RIGHT CONTACT FORM */}
                <form className="contact-form" onSubmit={handleSubmit}>

                    <h3>Send Us a Message</h3>

                    <div className="contact-input-group">
                        <label>Your Name</label>
                        <input
                            type="text"
                            name="name"
                            placeholder="Enter your name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="contact-input-group">
                        <label>Email Address</label>
                        <input
                            type="email"
                            name="email"
                            placeholder="Enter your email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="contact-input-group">
                        <label>Subject</label>
                        <input
                            type="text"
                            name="subject"
                            placeholder="Enter subject"
                            value={formData.subject}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="contact-input-group">
                        <label>Your Message</label>
                        <textarea
                            name="message"
                            rows="5"
                            placeholder="Write your message..."
                            value={formData.message}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <button type="submit" className="contact-submit">
                        Send Message <Send size={18} />
                    </button>

                </form>

            </div>
        </section>
    );
}

export default Contact;
