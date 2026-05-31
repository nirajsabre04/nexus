import React from "react";
import "./Company.css"; // style it your way
import { FaEye, FaBullseye, FaCar, FaFlask, FaIndustry, FaCogs, FaHeartbeat, FaSeedling, FaMountain, FaBolt, FaShoppingCart, FaUniversity } from "react-icons/fa";

const CompanyPage = () => {
  return (
    <div className="company-page">
      {/* Hero Section */}
      <div
        className="company-hero"
        style={{ backgroundImage: `url('/assets/images/S2.jpg')` }} // replace with your image path
      >
        <h1>About Us</h1>
      </div>

      {/* About Section */}
      <section className="company-about">
        <h2>A Technology Partner Who Understands Your Growth</h2>
        <p>
          At <strong>Nexus8 Tech Labs Pvt Ltd</strong>, we empower enterprises worldwide to embrace intelligent digital transformation. As a trusted provider of SAP, Salesforce, and Siemens solutions, we help midmarket businesses optimize operations, enhance customer engagement, and achieve sustainable growth through innovative technology.
        </p>
        <p>
          Our team specializes in ERP, CRM, and PLM consulting with deep expertise in SAP S/4HANA, SAP Business AI, SAP BTP, SAP SuccessFactors, SAP ARIBA, Salesforce CRM, and Siemens digital solutions. We guide organizations through every step of their modernization journey to unlock efficiency, agility, and enterprise intelligence.
        </p>
      </section>

      {/* Vision & Mission Section */}
      <section className="company-vision-mission">
        <div className="vision">
          <FaEye className="icon" />
          <h3>Our Vision</h3>
          <p>
            To be a leading global consulting partner for midmarket businesses, setting benchmarks in digital transformation and enterprise intelligence. We aim to empower companies to innovate and grow with agile, intelligent, and sustainable solutions across SAP, Salesforce, and Siemens platforms.
          </p>
        </div>
        <div className="mission">
          <FaBullseye className="icon" />
          <h3>Our Mission</h3>
          <p>
            Our mission is to drive enterprise intelligence through end-to-end digital transformation. By combining industry-leading technologies with a customer-first approach, we deliver high-impact solutions that optimize processes, enhance customer experiences, and enable businesses to scale and succeed.
          </p>
        </div>
      </section>

      {/* Industries Section */}
      <section className="company-industries">
        <h2>Industries We Serve</h2>
        <div className="industries-grid">
          <div className="industry-card"><FaCar /><p>Automotive & Auto Components</p></div>
          <div className="industry-card"><FaFlask /><p>Chemical</p></div>
          <div className="industry-card"><FaIndustry /><p>Industrial Machinery & Components</p></div>
          <div className="industry-card"><FaCogs /><p>Engineering, Procurement & Construction</p></div>
          <div className="industry-card"><FaHeartbeat /><p>Pharma, Life Sciences & Healthcare</p></div>
          <div className="industry-card"><FaSeedling /><p>Agribusiness, Food & Livestock</p></div>
          <div className="industry-card"><FaMountain /><p>Metal, Mining & Foundry</p></div>
          <div className="industry-card"><FaBolt /><p>Energy, Utilities, Oil & Gas</p></div>
          <div className="industry-card"><FaShoppingCart /><p>Consumer Products & Retail</p></div>
          <div className="industry-card"><FaUniversity /><p>Banking, Finance & Insurance</p></div>
        </div>
      </section>

      {/* Why Infonix */}
      <section className="company-why">
        <h2>Why Infonix?</h2>
        <p>Let’s innovate, optimize, and transform together!</p>
        <div className="why-points">
          <div className="point">
            <h4>1. Quality Focus</h4>
            <p>We deliver robust, high-quality solutions with best practices at the core.</p>
          </div>
          <div className="point">
            <h4>2. Proven Track Record</h4>
            <p>Decades of successful projects and satisfied global clients.</p>
          </div>
          <div className="point">
            <h4>3. Seamless Communication</h4>
            <p>Transparent communication, prompt updates, and collaborative workflows.</p>
          </div>
          <div className="point">
            <h4>4. Cost Efficiency</h4>
            <p>We optimize project costs while delivering maximum ROI for your investment.</p>
          </div>
          <div className="point">
            <h4>5. Deep Expertise</h4>
            <p>Certified experts with extensive SAP, Salesforce, and Siemens knowledge.</p>
          </div>
          <div className="point">
            <h4>6. Scalability</h4>
            <p>Flexible teams that scale with your growing business needs.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CompanyPage;
