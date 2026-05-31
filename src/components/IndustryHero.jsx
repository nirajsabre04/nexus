import React from "react";
import "./IndustryHero.css";

const IndustryHero = ({ image, heading, subheading, content }) => {
  return (
    <div className="industry-hero">
      <div className="industry-hero-banner">
        <img src={image} alt={heading} />
        <div className="industry-hero-overlay">
          <h1>{heading}</h1>
        </div>
      </div>

      <div className="industry-hero-content">
        <h2>{subheading}</h2>
        <p>{content}</p>
      </div>
    </div>
  );
};

export default IndustryHero;
