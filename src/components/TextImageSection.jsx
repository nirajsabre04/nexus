import React from "react";
import "./TextImageSection.css";

const ReusableTextImageSection = ({
  heading,
  info,
  image,
  primaryColor = "#0B5269",
  secondaryColor = "#30AECE",
}) => {
  return (
    <section
      className="sap-text-image-section"
      style={{ "--primary-color": primaryColor, "--secondary-color": secondaryColor }}
    >
      <div className="sap-text-image-wrapper">
        <div className="sap-text-image-content">
          <h2>{heading}</h2>
          <p>{info}</p>
        </div>
        <div className="sap-text-image-image">
          <img src={image} alt={heading} />
        </div>
      </div>
    </section>
  );
};

export default ReusableTextImageSection;
