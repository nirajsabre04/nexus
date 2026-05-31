import React from "react";
import { Link } from "react-router-dom";
import "./AboutHero.css";

const AboutHero = () => {
  const stats = [
    { value: "700+", label: "People" },
    { value: "10+", label: "Years of SAP Journey" },
    { value: "20+", label: "S/4 HANA Implementations" },
    { value: "6+", label: "Industry Sectors Served" },
    { value: "150+", label: "Customers Served" },
    { value: "10+", label: "Qualified Partner Package Solutions" },
    { value: "600+", label: "BTP Developments" },
    { value: "10K", label: "SAP Certifications Delivered" },
    { value: "7+", label: "SAP S/4HANA Public Cloud Implementations" },
  ];

  return (
    <section className="about-hero">
      <div className="about-hero-content">
        <h2>A technology company that cares for customers' enterprise needs</h2>
        <p>
          Nexus8 Tech Labs Pvt Ltd is a Software Technology company,
          headquartered in Nagpur, India, specializing in providing enterprise
          application services including SAP Enterprise Applications, Business
          Intelligence, Application Modernization, and developing Cloud
          Applications, Integrations, and Business Process Automations.
        </p>
        <p>
          Nexus8 Tech Labs Pvt Ltd is one of the leading partners in SAP
          solutions and currently has a strong presence in SAP S/4HANA
          Implementations, Support, Conversion & Cloud-Based Services. With a
          “Customer First” approach, the Infonix team works closely with
          clients to bring true value to every relationship.
        </p>
        <p>
          We have successfully executed 500+ projects across India, Europe, and
          the Middle East with a talented team of over 850 professionals across
          multiple delivery centers. We proudly serve 200+ customers with
          25+ S/4HANA Implementations/Migrations, SAP SuccessFactors, Concur
          integrations, and multiple SAP Fiori implementations.
        </p>
        <Link to="/company" className="about-hero-btn">
          Know More
        </Link>

        <div className="about-hero-stats">
          {stats.map((stat, index) => (
            <div className="about-hero-stat" key={index}>
              <h3>{stat.value}</h3>
              <p>{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutHero;
