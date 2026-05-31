import React from "react";
import { Link } from "react-router-dom";
import "./CTASection.css";
import BG from "../assets/images/CTA.webp"; // ✅ Put your background image here

const CTASection = () => {
  return (
    <section
      className="cta-section"
      style={{
        backgroundImage: `url(${BG})`,
      }}
    >
      <div className="cta-overlay">
        <h2>
          Contact us today to discover how <strong>{" "}
          <span style={{ color: "red" }}>
            Nexus8 Tech Labs Pvt Ltd
          </span>{" "}</strong> can help you achieve your goals with our specialized solutions.
        </h2>
        <Link to="/contact" className="cta-btn">
          Contact Us Today
        </Link>
      </div>
    </section>
  );
};

export default CTASection;
