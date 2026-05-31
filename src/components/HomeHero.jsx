import React from "react";
import { Link } from "react-router-dom";
import "./HomeHero.css";
import heroBg from "../assets/images/S5.jpg"; // ✅ Replace with your hero image

const HomeHero = () => {
  return (
    <section
      className="home-hero"
      style={{ backgroundImage: `url(${heroBg})` }}
    >
      <div className="home-hero-overlay">
        <div className="home-hero-content">
          <h1>Welcome to Nexus8 Tech Labs Pvt Ltd</h1>
          <p>Transforming Industries with Intelligent ERP & IT Solutions</p>
          <Link to="/company" className="hero-btn">Learn More About Us</Link>
        </div>
      </div>
    </section>
  );
};

export default HomeHero;
