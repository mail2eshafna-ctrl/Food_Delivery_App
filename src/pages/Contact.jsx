
import React, { useState } from "react";
import "../pages/Contact.css";

function Contact() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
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

    alert("Thank you! Your message has been submitted.");

    setFormData({
      name: "",
      email: "",
      phone: "",
      message: ""
    });
  };

  return (
    <div className="contact-container" id="contact">

      {/* Contact Hero */}
      <section className="contact-hero">
        <h1>
            <span>Contact Us</span>
            </h1>
        
        <p>We would love to hear from you!</p>
      </section>

      {/* Contact Section */}
      <section className="contact-section">

        {/* Contact Information */}
        <div className="contact-info">
          <h2>Get In Touch</h2>

          <p>
            Have questions about your food order?
            Our team is happy to help you.
          </p>

          <div className="info-item">
            <h3>📍 Address</h3>
            <p>Foodie, Madurai, Tamil Nadu</p>
          </div>

          <div className="info-item">
            <h3>📞 Phone</h3>
            <p>+91 98765 43210</p>
          </div>

          <div className="info-item">
            <h3>📧 Email</h3>
            <p>support@foodie.com</p>
          </div>

          <div className="info-item">
            <h3>🕒 Working Hours</h3>
            <p>Monday - Sunday: 9 AM - 10 PM</p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="contact-form">
          <h2>Send Us a Message</h2>

          <form onSubmit={handleSubmit}>

            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <input
              type="tel"
              name="phone"
              placeholder="Your Phone Number"
              value={formData.phone}
              onChange={handleChange}
              required
            />

            <textarea
              name="message"
              placeholder="Write your message..."
              value={formData.message}
              onChange={handleChange}
              rows="5"
              required
            />

            <button type="submit">
              Send Message →
            </button>

          </form>
        </div>

      </section>

    </div>
  );
}

export default Contact;
