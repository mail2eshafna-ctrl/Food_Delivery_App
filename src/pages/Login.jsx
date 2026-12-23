
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/Auth.css";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Login form submitted!");
  };

  return (
    <div className="auth-page">

      <div className="auth-card">

        {/* LEFT SIDE DESIGN */}
        <div className="auth-left">

          <div className="auth-brand">
            <img src="/images/logo1.png" alt="Foodie Logo" />
            <h2>"Taste the Happiness!"</h2>
          </div>

          <div className="floating-food food-one">🍕</div>
          <div className="floating-food food-two">🍔</div>
          <div className="floating-food food-three">🍟</div>
          <div className="floating-food food-four">🥗</div>
          <div className="floating-food food-five">🍩</div>

          <div className="auth-left-content">
            <h2>Delicious Food!</h2>

            <h3>Delivered With Love ❤️</h3>

            <p>
              Fresh food, amazing taste and
              fast delivery at your doorstep.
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

        {/* RIGHT SIDE LOGIN FORM */}
        <div className="auth-right">

          <div className="auth-form">

            <h2>Welcome Back!</h2>

            <p className="auth-subtitle">
              Login to your Foodie account
            </p>

            <form onSubmit={handleSubmit}>

              <label>Email ID</label>

              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <label>Password</label>

              <div className="password-wrapper">

                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? "🙈" : "👁️"}
                </button>

              </div>

              <button type="submit" className="auth-submit">
                Login →
              </button>

            </form>

            <p className="auth-switch">
              Don't have an account?
              <Link to="/register"> Register</Link>
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Login;
