import React from "react";
import "./ReusableFeatureSection.css";

const ReusableFeatureSection = ({
  sectionHeading,
  features = [],
  primaryColor = "#0B5269",
  secondaryColor = "#30AECE",
}) => {
  return (
    <section
      className="sap-feature-section"
      style={{ "--primary-color": primaryColor, "--secondary-color": secondaryColor }}
    >
      <h2 className="sap-feature-section-heading">{sectionHeading}</h2>
      <div className="sap-feature-boxes">
        {features.map((box, index) => (
          <div key={index} className="sap-feature-box">
            <div className="sap-feature-image">
              <img src={box.img} alt={box.heading} />
            </div>
            <div className="sap-feature-content">
              <h3>{box.heading}</h3>
              <p>{box.info}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ReusableFeatureSection;
