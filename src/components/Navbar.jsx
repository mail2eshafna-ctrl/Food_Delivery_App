
import React from "react";
import { Link } from "react-router-dom";

import "../styles/Navbar.css";
import "../styles/logo.css";

function Navbar() {
  return (
    <nav className="navbar">

      {/* LOGO */}
      <Link
        to="/"
        className="logo"
        onClick={() =>
          window.scrollTo({ top: 0, behavior: "smooth" })
        }
      >
        <img src="/images/logo1.png" alt="Foodie Logo" />
        <span>Foodie</span>
      </Link>

      {/* LEFT NAVIGATION */}
      <ul className="nav-links">

        <li>
          <Link to="/">Home</Link>
        </li>

        <li>
          <Link to="/#about">About</Link>
        </li>

        <li>
          <Link to="/#contact">Contact</Link>
        </li>

      </ul>

      {/* RIGHT NAVIGATION */}
      <ul className="nav-right">

        <li>
          <Link to="/restaurants">Restaurants</Link>
        </li>

        <li>
          <Link to="/cart">Cart 🛒</Link>
        </li>

        <li>
          <Link to="/login">Login</Link>
        </li>

        {/* PROFILE ICON */}
        <li>
          <Link to="/profile" className="profile-nav-link">
            <span className="profile-nav-icon">👤</span>
          </Link>
        </li>

      </ul>

    </nav>
  );
}

export default Navbar;
