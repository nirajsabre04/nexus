import React from "react";
import "./SapFeatureGrid.css";
import { FaCheckCircle } from "react-icons/fa"; // Example icon, replace with yours

const SapFeatureGrid = ({ 
  heading, 
  features = [], 
  primaryColor = "#0B5269", 
  secondaryColor = "#30AECE" 
}) => {
  return (
    <section
      className="sap-feature-grid"
      style={{ "--primary-color": primaryColor, "--secondary-color": secondaryColor }}
    >
      <h2 className="sap-feature-grid-heading">{heading}</h2>
      <div className="sap-feature-grid-wrapper">
        {features.map((item, index) => (
          <div key={index} className="sap-feature-grid-item">
            <div className="sap-feature-icon">
              {/* Example: using FaCheckCircle icon, replace with your own */}
              <FaCheckCircle size={40} />
            </div>
            <h3>{item.title}</h3>
            <p>{item.info}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SapFeatureGrid;
