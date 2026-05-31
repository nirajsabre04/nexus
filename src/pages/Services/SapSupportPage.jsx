import React from "react";
import ReusableHeroCounter from "../../components/ReusableHeroCounter";
import ReusableFeatureSection from "../../components/ReusableFeatureSection";
import SapFeatureGrid from "../../components/SapFeatureGrid";
import ReusableTextSection from "../../components/ReusableTextSection";
import CareersCTA from "../../components/CareersCTA";
import sapBg from "../../assets/images/S1.jpg";
import img1 from "../../assets/images/S5.jpg";
import img2 from "../../assets/images/Careers.webp";
import img3 from "../../assets/images/SAP2.png";
import sapImage from "../../assets/images/SAP.webp";
import ReusableTextImageSection from "../../components/TextImageSection";

const SapSupportPage = () => {
  const counters = [
    { label: "Support Tickets Resolved", value: 1500, suffix: "+" },
    { label: "Global Clients", value: 50000 },
    { label: "Certified SAP Consultants", value: 100, suffix: "+" },
    { label: "Industries Served", value: 20, suffix: "+" },
  ];

  const features = [
    {
      img: img1,
      heading: "Proactive Monitoring",
      info: "24/7 system monitoring and health checks to prevent issues before they occur.",
    },
    {
      img: img2,
      heading: "Issue Resolution",
      info: "Rapid identification, troubleshooting, and resolution of technical and functional SAP issues.",
    },
    {
      img: img3,
      heading: "Continuous Improvement",
      info: "We help optimize your SAP landscape continuously with performance tuning and enhancement support.",
    },
  ];

  const grid = [
    { title: "24/7 SAP Helpdesk", info: "Round-the-clock support from certified SAP experts." },
    { title: "Remote & Onsite Support", info: "Flexible support models tailored to your business needs." },
    { title: "System Health Checks", info: "Regular audits to maintain optimal system performance." },
    { title: "Incident Management", info: "Clear SLA-driven issue resolution with root cause analysis." },
    { title: "User Training & Guidance", info: "Knowledge transfer to ensure smooth operations." },
    { title: "Enhancement Services", info: "Recommendations for improvements and upgrades." },
  ];

  const heading = "OUR SAP SUPPORT APPROACH";
  const content = `At Nexus8 Tech Labs, we offer comprehensive SAP Support Services to help you maintain business continuity, improve performance, and maximize ROI from your SAP investments.

Our support services cover technical, functional, and strategic needs — from incident management and system monitoring to ongoing optimizations and upgrades. With dedicated teams, proactive system health checks, and SLA-backed support models, we ensure your SAP systems run smoothly with minimal downtime.

We help you reduce risks, control costs, and stay ahead of evolving business requirements with expert guidance and user enablement. Trust Nexus8 Tech Labs to be your reliable SAP support partner for seamless, uninterrupted operations.

Contact Nexus8 Tech Labs today to keep your SAP systems healthy, secure, and optimized.`;

  const textheading = "SAP Support";
  const info = `SAP Support Services help organizations maintain, optimize, and evolve their SAP landscape. With proactive monitoring, incident management, and continuous improvement, SAP Support ensures high system availability, performance, and user satisfaction.`;

  return (
    <>
      <ReusableHeroCounter
        backgroundImage={sapBg}
        heading="SAP Support Services"
        counters={counters}
      />
      <ReusableTextImageSection
        heading={textheading}
        info={info}
        image={sapImage}
      />
      <ReusableFeatureSection
        sectionHeading="Infonix’s SAP Support Services"
        features={features}
      />
      <SapFeatureGrid
        heading="Reliable SAP Support for smooth operations and business continuity."
        features={grid}
      />
      <ReusableTextSection
        heading={heading}
        content={content}
      />
      <CareersCTA />
    </>
  );
};

export default SapSupportPage;
