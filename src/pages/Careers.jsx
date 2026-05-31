import React from "react";
import "./Careers.css";
import S1 from "../assets/images/Careers.webp"; // Replace with your hero image
import CountUp from "react-countup";
import CareersCTA from "../components/CareersCTA";

const Careers = () => {
  return (
    <div className="careers-page">
      {/* Hero Image */}
      <div className="careers-hero">
        <img src={S1} alt="Careers" />
      </div>
      {/* Counters */}
      <div className="careers-counters">
        <div className="counter-box">
          <h2><CountUp end={90} duration={3} />%</h2>
          <p>Global Customers</p>
        </div>
        <div className="counter-box">
          <h2><CountUp end={60000} duration={3} /></h2>
          <p>Satisfied Users Globally</p>
        </div>
        <div className="counter-box">
          <h2><CountUp end={80} duration={3} />%</h2>
          <p>Certified Resources</p>
        </div>
        <div className="counter-box">
          <h2><CountUp end={55} duration={3} />+</h2>
          <p>Active Customers</p>
        </div>
      </div>
      <div className="careers-divider"></div>

<div className="careers-wave">
  <svg viewBox="0 0 1440 100" preserveAspectRatio="none">
    <path
      d="M0,0 C480,100 960,0 1440,100 L1440,100 L0,100 Z"
      fill="var(--bg-color)"
    />
  </svg>
</div>

         <CareersCTA />
    </div>
  );
};

export default Careers;
