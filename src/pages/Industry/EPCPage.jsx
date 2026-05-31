import React from "react";
import IndustryHero from "../../components/IndustryHero";
import IndustrySolutions from "../../components/IndustrySolutions";
import KeyOfferings from "../../components/KeyOfferings";
import CTASection from "../../components/CTASection";

import { FaHardHat, FaRecycle, FaExchangeAlt, FaChartLine, FaGlobe } from "react-icons/fa";
import { FaCogs, FaNetworkWired, FaDraftingCompass, FaUsers, FaLeaf, FaCheckCircle } from "react-icons/fa";

import epcHeroImage from "../../assets/images/Engineering.webp"; // ✅ Replace with your EPC hero image
import epcBG from "../../assets/images/EngineeringBG.webp"; // ✅ Replace with your sticky background image

const epcSolutions = [
  {
    icon: <FaHardHat />,
    heading: "Integrated Project Management",
    content: "Ensure seamless coordination across engineering, procurement, and construction phases for timely project delivery."
  },
  {
    icon: <FaRecycle />,
    heading: "Sustainable Practices",
    content: "Adopt eco-friendly construction methods and procurement strategies that reduce environmental impact."
  },
  {
    icon: <FaExchangeAlt />,
    heading: "Dynamic Supply Chain Integration",
    content: "Develop agile supply chains that respond quickly to project demands and site requirements."
  },
  {
    icon: <FaChartLine />,
    heading: "Data-Driven Decision Making",
    content: "Leverage real-time data analytics for precise project monitoring and risk mitigation."
  },
  {
    icon: <FaGlobe />,
    heading: "Compliance & Safety Standards",
    content: "Maintain global compliance and uphold stringent safety standards across projects."
  }
];

const epcOfferings = [
  {
    icon: <FaCogs />,
    title: "End-to-End ERP for EPC",
    description: "Manage every phase of EPC projects with integrated ERP modules designed for complex workflows."
  },
  {
    icon: <FaNetworkWired />,
    title: "Collaborative Supply Chains",
    description: "Build robust networks with suppliers and contractors for transparent procurement."
  },
  {
    icon: <FaDraftingCompass />,
    title: "Precision Engineering Design",
    description: "Utilize advanced design tools for accurate project planning and execution."
  },
  {
    icon: <FaUsers />,
    title: "Client-Centric Execution",
    description: "Deliver projects that meet client expectations with transparent reporting and collaboration."
  },
  {
    icon: <FaLeaf />,
    title: "Green Construction Integration",
    description: "Implement sustainable practices to reduce carbon footprint and meet environmental standards."
  },
  {
    icon: <FaCheckCircle />,
    title: "Quality & Compliance Assurance",
    description: "Ensure quality deliverables that align with local and international regulatory requirements."
  }
];

const EPCPage = () => {
  return (
    <>
      <IndustryHero
        image={epcHeroImage}
        heading="Engineering, Procurement, and Construction (EPC)"
        subheading="Delivering Complex Projects with Precision and Efficiency"
        content="Nexus8 Tech Labs Pvt Ltd empowers EPC companies with integrated ERP and IT solutions to manage every aspect of engineering, procurement, and construction. Drive efficiency, sustainability, and compliance while delivering projects on time and within budget."
      />

      <IndustrySolutions
        title="Our EPC Solutions Lead To:"
        solutions={epcSolutions}
      />

      <KeyOfferings
        heading="Our Key Offerings"
        offerings={epcOfferings}
        backgroundImage={epcBG}
      />

      <CTASection />
    </>
  );
};

export default EPCPage;
