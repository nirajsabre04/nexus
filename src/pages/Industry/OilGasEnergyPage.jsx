import React from "react";
import IndustryHero from "../../components/IndustryHero";
import IndustrySolutions from "../../components/IndustrySolutions";
import KeyOfferings from "../../components/KeyOfferings";
import CTASection from "../../components/CTASection";

import {
  FaOilCan,
  FaLeaf,
  FaExchangeAlt,
  FaChartLine,
  FaShieldAlt
} from "react-icons/fa";

import {
  FaCogs,
  FaNetworkWired,
  FaRobot,
  FaUsers,
  FaBolt,
  FaRegCheckCircle
} from "react-icons/fa";

import oilHeroImage from "../../assets/images/OilBg.webp"; // ✅ Replace with your Oil & Gas hero image
import oilBG from "../../assets/images/S4.jpg"; // ✅ Replace with your sticky BG image

const oilSolutions = [
  {
    icon: <FaOilCan />,
    heading: "Efficient Extraction & Production",
    content:
      "Optimize upstream operations with integrated ERP solutions that enhance production efficiency."
  },
  {
    icon: <FaLeaf />,
    heading: "Sustainable Energy Practices",
    content:
      "Adopt environmentally responsible methods to reduce emissions and comply with regulations."
  },
  {
    icon: <FaExchangeAlt />,
    heading: "Agile Supply Chain & Distribution",
    content:
      "Ensure smooth logistics for oil, gas, and energy distribution with robust supply chain systems."
  },
  {
    icon: <FaChartLine />,
    heading: "Data-Driven Operational Insights",
    content:
      "Use real-time data analytics for predictive maintenance, production forecasting, and cost optimization."
  },
  {
    icon: <FaShieldAlt />,
    heading: "Regulatory Compliance & Safety",
    content:
      "Maintain strict compliance with global standards and ensure workforce safety across all sites."
  }
];

const oilOfferings = [
  {
    icon: <FaCogs />,
    title: "Integrated Energy ERP Systems",
    description:
      "Manage complex upstream, midstream, and downstream operations with tailored ERP solutions."
  },
  {
    icon: <FaNetworkWired />,
    title: "Smart Supply Chain Solutions",
    description:
      "Build flexible and resilient supply chains for oil & gas transport and storage."
  },
  {
    icon: <FaRobot />,
    title: "IoT & Automation",
    description:
      "Leverage IoT and automation to monitor equipment health, reduce downtime, and boost productivity."
  },
  {
    icon: <FaUsers />,
    title: "Workforce Management & Safety",
    description:
      "Empower field teams with tools for remote monitoring, safety checks, and compliance reporting."
  },
  {
    icon: <FaBolt />,
    title: "Sustainability Integration",
    description:
      "Implement energy-efficient practices and renewable integrations for a greener future."
  },
  {
    icon: <FaRegCheckCircle />,
    title: "Quality Assurance & Compliance",
    description:
      "Ensure product quality, adherence to standards, and full traceability across operations."
  }
];

const OilGasEnergyPage = () => {
  return (
    <>
      <IndustryHero
        image={oilHeroImage}
        heading="Oil, Gas, and Energy"
        subheading="Driving Innovation and Sustainability in Energy Operations"
        content="Nexus8 Tech Labs Pvt Ltd delivers robust ERP and IT solutions for the oil, gas, and energy industries. From extraction to distribution, our systems help maximize efficiency, ensure safety, and promote sustainability in a rapidly evolving energy landscape."
      />

      <IndustrySolutions
        title="Our Oil & Gas Solutions Lead To:"
        solutions={oilSolutions}
      />

      <KeyOfferings
        heading="Our Key Offerings"
        offerings={oilOfferings}
        backgroundImage={oilBG}
      />

      <CTASection />
    </>
  );
};

export default OilGasEnergyPage;
