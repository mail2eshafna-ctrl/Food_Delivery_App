
import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

import "./Home.css";
import "../pages/About.css";
import "../pages/Contact.css";

function Home() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const sectionId = location.hash.replace("#", "");

      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 100);
    }
  }, [location.hash]);

  return (
    <div className="home-container">

      {/* VIDEO HERO SECTION */}
      <section className="video-hero">
        <video
          className="background-video"
          autoPlay
          muted
          loop
          playsInline
        >
          <source src="/videos/foodbg.mp4" type="video/mp4" />
          Your browser does not support video.
        </video>

        <div className="orange-overlay"></div>

        <div className="hero-content">
          <h3>🍔 Welcome to Foodie</h3>

          <h1>
            <span>Delicious Food!</span>
            <br />
            <span>Delivered With Love!</span>
          </h1>

          <p>
            Order your favourite food from the best restaurants.
          </p>

          <Link to="/restaurants" className="explore-btn">
            Explore Food →
          </Link>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <About />

      {/* CONTACT SECTION */}
      <Contact />

    </div>
  );
}


// =====================================
// ABOUT COMPONENT
// =====================================

function About() {
  const [activeTab, setActiveTab] = useState("mission");

  const aboutData = {
    mission: {
      title: "Our Mission",
      description:
        "Our mission is to make delicious food accessible to everyone. We connect customers with their favourite restaurants and deliver fresh, tasty meals right to their doorstep. We believe great food brings happiness to every home.",
      image: "/images/delivery-boy.png",
      imageAlt: "Food delivery partner"
    },

    vision: {
      title: "Our Vision",
      description:
        "Our vision is to become everyone's favourite food delivery destination. We aim to create a seamless food ordering experience by connecting people, restaurants and delivery partners through convenience, quality and innovation.",
      image: "/images/delicious-food.png",
      imageAlt: "Delicious food"
    },

    promise: {
      title: "Our Promise",
      description:
        "We promise fresh food, reliable delivery and a delightful experience with every order. From choosing your favourite meal to receiving it at your doorstep, we are committed to bringing you quality, convenience and happiness.",
      image: "/images/food-promise.png",
      imageAlt: "Freshly prepared food"
    }
  };

  const currentContent = aboutData[activeTab];

  return (
    <div className="about-container" id="about">

      {/* HERO SECTION */}
      <section className="about-hero">
        <div className="hero-food-decoration">
          🍕 🍔 🥗 🍟
        </div>

        <span className="about-tag">
          <h1>About</h1>
        
        <p>
          Bringing delicious food, unforgettable flavours and happiness
          straight to your doorstep!
        </p>
        </span>

        <div className="hero-highlights">
          <span>🍽️ Freshly Prepared</span>
          <span>🚀 Quick Delivery</span>
          <span>❤️ Made With Love</span>
        </div>
      </section>

      {/* WHO WE ARE */}
      <section className="about-content">
        <div className="about-text">
          <span className="section-tag">OUR STORY</span>

          <h2>Who We Are</h2>

          <p>
            Welcome to Foodie – your favourite destination for delicious
            food and convenient online ordering!
          </p>

          <p>
            We believe that great food brings people together. Foodie makes
            it easy to discover amazing restaurants, explore tasty dishes
            and enjoy your favourite meals without leaving your home.
          </p>

          <p>
            From everyday meals to special celebrations, we are here to
            make every food experience simple, enjoyable and memorable.
          </p>

          <div className="about-mini-points">
            <div>✓ Easy Online Ordering</div>
            <div>✓ Favourite Restaurants</div>
            <div>✓ Convenient Food Delivery</div>
          </div>
        </div>

        <div className="about-image">
          <img
            src="/images/food.jpeg"
            alt="Delicious Food"
          />

          <div className="image-caption">
            <span>🍴</span>

            <div>
              <h3>Made For Food Lovers</h3>
              <p>Every meal brings happiness!</p>
            </div>
          </div>
        </div>
      </section>

      {/* MISSION, VISION AND PROMISE */}
      <section className="about-story-section">
        <div className="about-heading">
          <span></span>
          <h2>GET TO KNOW US</h2>
          <span></span>
        </div>

        <div className="about-story-layout">

          <div className="about-tabs">
            <button
              className={activeTab === "mission" ? "active" : ""}
              onClick={() => setActiveTab("mission")}
            >
              Mission <span>→</span>
            </button>

            <button
              className={activeTab === "vision" ? "active" : ""}
              onClick={() => setActiveTab("vision")}
            >
              Vision <span>→</span>
            </button>

            <button
              className={activeTab === "promise" ? "active" : ""}
              onClick={() => setActiveTab("promise")}
            >
              Promise <span>→</span>
            </button>
          </div>

          <div className="about-tab-content" key={activeTab}>
            <h2>{currentContent.title}</h2>

            <p>{currentContent.description}</p>

            <div className="about-small-line"></div>

            <h4>
              Delivering happiness, one meal at a time!
            </h4>
          </div>

            {/* RIGHT SIDE - IMAGE */}
  <div className="about-story-image">
    <img
      src={
        activeTab === "mission"
          ? "/images/delicious-food.jpeg"
          : activeTab === "vision"
          ? "/images/delivery-boy.jpeg"
          : "/images/food-promise.jpeg"
      }
      alt={activeTab}
    />
  </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="why-section">
        <div className="section-heading">
          <span className="section-tag">
            THE FOODIE ADVANTAGE
          </span>

          <h2>Why Choose Foodie?</h2>

          <p>
            Everything you need for a better food ordering experience.
          </p>
        </div>

        <div className="features">
          <div className="feature-card">
            <div className="feature-icon">🚀</div>
            <h3>Fast & Convenient</h3>
            <p>Enjoy a simple ordering experience and convenient delivery.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🍕</div>
            <h3>Delicious Choices</h3>
            <p>Discover a variety of meals to satisfy every craving.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">📱</div>
            <h3>Easy Ordering</h3>
            <p>Browse menus and place your orders in just a few clicks.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">❤️</div>
            <h3>Customer First</h3>
            <p>We aim to make every customer's food journey enjoyable.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🏪</div>
            <h3>Restaurant Partners</h3>
            <p>Explore food options from different restaurant partners.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🔒</div>
            <h3>Secure Experience</h3>
            <p>Enjoy a smooth and secure online ordering experience.</p>
          </div>
        </div>
      </section>

      {/* FOOD CATEGORIES */}
      <section className="food-category-section">
        <div className="section-heading">
          <span className="section-tag">
            EXPLORE THE TASTE
          </span>

          <h2>Something Delicious For Everyone</h2>

          <p>
            Find something special for every craving.
          </p>
        </div>

        <div className="food-categories">
          <div className="food-category">
            <span>🍔</span>
            <h3>Burgers</h3>
            <p>Juicy and delicious bites</p>
          </div>

          <div className="food-category">
            <span>🍕</span>
            <h3>Pizza</h3>
            <p>Cheesy and flavourful</p>
          </div>

          <div className="food-category">
            <span>🍛</span>
            <h3>Indian Meals</h3>
            <p>Traditional favourite flavours</p>
          </div>

          <div className="food-category">
            <span>🍰</span>
            <h3>Desserts</h3>
            <p>Sweet moments of happiness</p>
          </div>

          <div className="food-category">
            <span>🥤</span>
            <h3>Beverages</h3>
            <p>Refreshing every sip</p>
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="about-cta">
        <div>
          <span>YOUR NEXT FAVOURITE MEAL IS WAITING!</span>

          <h2>Craving Something Delicious?</h2>

          <p>
            Explore amazing food and make your next meal special with Foodie.
          </p>
        </div>
      </section>

    </div>
  );
}


// =====================================
// CONTACT COMPONENT
// =====================================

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

      {/* CONTACT HERO */}
      <section className="contact-hero">
        <h1>
          <span>Contact Us</span>
        </h1>

        <p>We would love to hear from you!</p>
      </section>

      {/* CONTACT SECTION */}
      <section className="contact-section">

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

        {/* CONTACT FORM */}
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

export default Home;
