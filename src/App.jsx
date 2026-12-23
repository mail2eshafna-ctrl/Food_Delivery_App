
import React from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./components/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";

import Restaurant from "./pages/Restaurant";
import Cart from "./pages/Cart";

import "./styles/App.css";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />      
        <Route path="/profile" element={<Profile />} />
        <Route path="/restaurants" element={<Restaurant />} />
        <Route path="/cart" element={<Cart />} />
        </Routes>
      <Footer />
    </>
  );
}

export default App;
