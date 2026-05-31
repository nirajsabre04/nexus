import React from "react";
import "./PartnersSlider.css";

import awsLogo from "../assets/logos/AWS.png";
import salesforceLogo from "../assets/logos/salesforce.jpeg";
import azureLogo from "../assets/logos/azure.png";
import microsoftLogo from "../assets/logos/microsoft.png";
import tableauLogo from "../assets/logos/tableau.png";
import googleCloudLogo from "../assets/logos/googlecolud.png";
import oracleLogo from "../assets/logos/oracle.png";
import sapLogo from "../assets/logos/sap.jpeg";
import ibmLogo from "../assets/logos/ibm.png";
import ciscoLogo from "../assets/logos/cisco.png";
// Add your real logo files here

const PartnersSlider = () => {
  const logos = [
    awsLogo,
    salesforceLogo,
    azureLogo,
    microsoftLogo,
    tableauLogo,
    googleCloudLogo,
    oracleLogo,
    sapLogo,
    ibmLogo,
    ciscoLogo,
  ];

  return (
    <section className="partners-slider">
      <h2>Our Partners</h2>
      <p>Trusted Partnerships with Industry Leaders</p>

      <div className="slider">
        <div className="slide-track">
          {logos.concat(logos).map((logo, index) => (
            <div className="slide" key={index}>
              <img src={logo} alt={`Partner ${index}`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnersSlider;
