import React from "react";
import "./ReusableTextSection.css";

const ReusableTextSection = ({
  heading,
  content,
  primaryColor = "#0B5269",
  secondaryColor = "#30AECE",
}) => {
  return (
    <section
      className="sap-text-section"
      style={{ "--primary-color": primaryColor, "--secondary-color": secondaryColor }}
    >
      <div className="sap-text-section-container">
        <h2 className="sap-text-section-heading">{heading}</h2>
        <p className="sap-text-section-content">{content}</p>
      </div>
    </section>
  );
};

export default ReusableTextSection;
