import React from "react";
import IndustryHero from "../../components/IndustryHero";
import IndustrySolutions from "../../components/IndustrySolutions";
import KeyOfferings from "../../components/KeyOfferings";
import CTASection from "../../components/CTASection";

import {
  FaIndustry,
  FaRecycle,
  FaExchangeAlt,
  FaChartLine,
  FaShieldAlt
} from "react-icons/fa";

import {
  FaCogs,
  FaNetworkWired,
  FaRobot,
  FaUsers,
  FaLeaf,
  FaRegCheckCircle
} from "react-icons/fa";

import foundryHeroImage from "../../assets/images/Metal.webp"; // ✅ Replace with your hero image
import foundryBG from "../../assets/images/Machinery.webp"; // ✅ Replace with your sticky BG image

const foundrySolutions = [
  {
    icon: <FaIndustry />,
    heading: "Optimized Production Processes",
    content:
      "Implement precise ERP workflows to streamline mining, smelting, and foundry operations."
  },
  {
    icon: <FaRecycle />,
    heading: "Sustainable Resource Management",
    content:
      "Adopt eco-friendly practices for waste reduction and resource conservation in metal production."
  },
  {
    icon: <FaExchangeAlt />,
    heading: "Robust Supply Chain",
    content:
      "Build resilient supply chains to handle raw materials, transport, and distribution efficiently."
  },
  {
    icon: <FaChartLine />,
    heading: "Data-Driven Operational Insights",
    content:
      "Leverage analytics for predictive maintenance, yield tracking, and resource optimization."
  },
  {
    icon: <FaShieldAlt />,
    heading: "Safety & Compliance Assurance",
    content:
      "Ensure workplace safety and comply with environmental standards through integrated solutions."
  }
];

const foundryOfferings = [
  {
    icon: <FaCogs />,
    title: "Advanced ERP for Metals & Mining",
    description:
      "Streamline production, inventory, and logistics with ERP systems tailored for heavy industries."
  },
  {
    icon: <FaNetworkWired />,
    title: "Integrated Supply Chain Management",
    description:
      "Manage the entire supply chain for raw materials, processing, and delivery seamlessly."
  },
  {
    icon: <FaRobot />,
    title: "Smart Automation Solutions",
    description:
      "Introduce automation and IoT for predictive maintenance and optimized operations."
  },
  {
    icon: <FaUsers />,
    title: "Workforce & Safety Management",
    description:
      "Empower your teams with tools for safety monitoring, compliance, and efficient operations."
  },
  {
    icon: <FaLeaf />,
    title: "Sustainability Integration",
    description:
      "Incorporate sustainable practices to reduce emissions and environmental impact."
  },
  {
    icon: <FaRegCheckCircle />,
    title: "Quality Control & Traceability",
    description:
      "Ensure quality assurance with complete traceability across the production lifecycle."
  }
];

const MetalFoundryMiningPage = () => {
  return (
    <>
      <IndustryHero
        image={foundryHeroImage}
        heading="Metal, Foundry, and Mining"
        subheading="Innovating Efficiency and Sustainability in Metal & Mining Operations"
        content="Nexus8 Tech Labs Pvt Ltd delivers integrated ERP and IT solutions for the metal, foundry, and mining sectors. Maximize productivity, maintain safety, and drive sustainability with solutions built for the demanding needs of heavy industry."
      />

      <IndustrySolutions
        title="Our Metal & Mining Solutions Lead To:"
        solutions={foundrySolutions}
      />

      <KeyOfferings
        heading="Our Key Offerings"
        offerings={foundryOfferings}
        backgroundImage={foundryBG}
      />

      <CTASection />
    </>
  );
};

export default MetalFoundryMiningPage;
