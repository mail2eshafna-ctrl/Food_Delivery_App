
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/Auth.css";

function Register() {

  const [step, setStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    mobile: "",
    location: "",
    address: "",
    userType: "Customer"
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleNext = (e) => {
    e.preventDefault();
    setStep(2);
  };

  const handleBack = () => {
    setStep(1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Registration Details:", formData);

    alert("Registration Successful! Welcome to Foodie.");
  };

  return (
    <div className="auth-page">

      <div className="auth-card register-card">

        {/* LEFT SIDE DESIGN */}
        <div className="auth-left">

          <div className="auth-brand">
            <img src="/images/logo1.png" alt="Foodie Logo" />
            <h1>Foodie</h1>
          </div>

          {/* FLOATING FOOD ANIMATION */}
          <div className="floating-food food-one">🍕</div>
          <div className="floating-food food-two">🍔</div>
          <div className="floating-food food-three">🍟</div>
          <div className="floating-food food-four">🥗</div>
          <div className="floating-food food-five">🍩</div>
         

          <div className="auth-left-content">

            <h2>Join Foodie!</h2>

            <h3>Delicious Moments Start Here ❤️</h3>

            <p>
              Discover amazing restaurants,
              delicious food and fast delivery
              at your doorstep.
            </p>

            <div className="auth-decoration">
              <span>🍽️</span>
              <span>🥤</span>
              <span>🍰</span>
            </div>

          </div>

          <div className="auth-left-footer">
            "Eat Well, Live Happy!"
          </div>

        </div>

        {/* RIGHT SIDE REGISTER FORM */}
        <div className="auth-right">

          <div className="auth-form">

            {step === 1 ? (

              <>
                <h2>Create Account</h2>

                <p className="auth-subtitle">
                  Step 1 of 2 - Basic Details
                </p>

                {/* STEP INDICATOR */}
                <div className="register-progress">
                  <span className="active-step">1</span>
                  <span className="progress-line"></span>
                  <span className="inactive-step">2</span>
                </div>

                <form onSubmit={handleNext}>

                  <label>Username</label>

                  <input
                    type="text"
                    name="username"
                    placeholder="Enter your username"
                    value={formData.username}
                    onChange={handleChange}
                    required
                  />

                  <label>Email ID</label>

                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />

                  <label>Password</label>

                  <div className="password-wrapper">

                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      placeholder="Create password"
                      value={formData.password}
                      onChange={handleChange}
                      required
                    />

                    <button
                      type="button"
                      className="password-toggle"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                    >
                      {showPassword ? "🙈" : "👁️"}
                    </button>

                  </div>

                  <button type="submit" className="auth-submit">
                    Next →
                  </button>

                </form>
              </>

            ) : (

              <>
                <h2>Complete Your Profile</h2>

                <p className="auth-subtitle">
                  Step 2 of 2 - Additional Details
                </p>

                {/* STEP INDICATOR */}
                <div className="register-progress">
                  <span className="completed-step">✓</span>
                  <span className="progress-line completed-line"></span>
                  <span className="active-step">2</span>
                </div>

                <form onSubmit={handleSubmit}>

                  <label>Mobile Number</label>

                  <input
                    type="tel"
                    name="mobile"
                    placeholder="Enter 10-digit mobile number"
                    value={formData.mobile}
                    onChange={handleChange}
                    pattern="[0-9]{10}"
                    maxLength="10"
                    title="Enter a valid 10-digit mobile number"
                    required
                  />

                  <label>Location</label>

                  <input
                    type="text"
                    name="location"
                    placeholder="Enter your location"
                    value={formData.location}
                    onChange={handleChange}
                    required
                  />

                  <label>Address</label>

                  <textarea
                    name="address"
                    placeholder="Enter your full address"
                    value={formData.address}
                    onChange={handleChange}
                    rows="3"
                    required
                  />

                  <label>User Type</label>

                  <select
                    name="userType"
                    value={formData.userType}
                    onChange={handleChange}
                    required
                  >
                    <option value="Customer">🛍️ Customer</option>
                    <option value="Shop Owner">🏪 Shop Owner</option>
                    <option value="Delivery Boy">🛵 Delivery Boy</option>
                  </select>

                  <div className="register-buttons">

                    <button
                      type="button"
                      className="back-button"
                      onClick={handleBack}
                    >
                      ← Back
                    </button>

                    <button
                      type="submit"
                      className="auth-submit"
                    >
                      Register →
                    </button>

                  </div>

                </form>
              </>

            )}

            <p className="auth-switch">
              Already have an account?
              <Link to="/login"> Login</Link>
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Register;
