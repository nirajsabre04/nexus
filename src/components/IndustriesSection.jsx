import React from "react";
import { Link } from "react-router-dom";
import "./IndustriesSection.css";

const IndustriesSection = ({ industries}) => {
  return (
    <section className="infonix-industries-section">
      {/* <div
        className="infonix-industries-bg"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      ></div> */}
      <div className="infonix-industries-content">
        <h2>Our Industries</h2>
        <p>Simplified Business Processes for Specific Industries</p>
        <div className="infonix-industries-grid">
          {industries.map((industry, index) => (
            <div className="infonix-industry-card" key={index}>
              <div className="infonix-industry-image">
                <img src={industry.image} alt={industry.title} />
                <div className="infonix-industry-icon">{industry.icon}</div>
              </div>
              <div className="infonix-industry-info">
                <h3>{industry.title}</h3>
                <p>{industry.description}</p>
                <Link to={industry.link} className="infonix-know-more-btn">
                  Know More
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IndustriesSection;
