import React from "react";
import IndustryHero from "../../components/IndustryHero";
import IndustrySolutions from "../../components/IndustrySolutions";
import KeyOfferings from "../../components/KeyOfferings";
import CTASection from "../../components/CTASection";

import { FaFlask, FaRecycle, FaNetworkWired, FaChartLine, FaGlobe } from "react-icons/fa";
import { FaCogs, FaShieldAlt, FaRobot, FaUsers, FaLeaf } from "react-icons/fa";

import chemicalImage from "../../assets/images/ChemicalBG.webp"; // your hero image for chemical
import chemicalBG from "../../assets/images/Chemical.webp"; // your sticky bg for KeyOfferings

const chemicalSolutions = [
  {
    icon: <FaFlask />,
    heading: "Safe & Compliant Production",
    content: "Ensure your chemical production meets stringent safety and compliance standards globally."
  },
  {
    icon: <FaRecycle />,
    heading: "Sustainable Processes",
    content: "Adopt green practices to minimize waste and environmental impact in chemical manufacturing."
  },
  {
    icon: <FaNetworkWired />,
    heading: "Resilient Supply Chains",
    content: "Build agile supply networks that adapt to changes in demand and regulations efficiently."
  },
  {
    icon: <FaChartLine />,
    heading: "Data-Driven R&D",
    content: "Leverage data and analytics to accelerate research, product development, and market entry."
  },
  {
    icon: <FaGlobe />,
    heading: "Global Regulatory Adherence",
    content: "Stay ahead with solutions that align operations to local and global chemical regulations."
  }
];

const chemicalOfferings = [
  {
    icon: <FaCogs />,
    title: "Advanced ERP for Chemicals",
    description: "Manage complex chemical processes with ERP systems built for compliance and traceability."
  },
  {
    icon: <FaShieldAlt />,
    title: "Regulatory Compliance",
    description: "Integrate robust compliance checks to meet strict industry standards effortlessly."
  },
  {
    icon: <FaRobot />,
    title: "Process Automation",
    description: "Automate repetitive tasks for better efficiency and reduced operational risks."
  },
  {
    icon: <FaUsers />,
    title: "Customer-Centric Solutions",
    description: "Deliver customized solutions that build trust and long-term partnerships."
  },
  {
    icon: <FaLeaf />,
    title: "Sustainability Programs",
    description: "Embed sustainability into every layer of production and supply chain."
  }
];

const ChemicalPage = () => {
  return (
    <>
      <IndustryHero
        image={chemicalImage}
        heading="Chemical & Process Industry"
        subheading="Driving Safety, Compliance & Sustainability!"
        content="Nexus8 Tech Labs Pvt Ltd empowers the chemical industry with tailored ERP and digital solutions that prioritize safety, ensure compliance, and enhance sustainability. Stay competitive and responsible in a highly regulated sector."
      />

      <IndustrySolutions
        title="Our Chemical Solutions Lead To:"
        solutions={chemicalSolutions}
      />

      <KeyOfferings
        heading="Our Key Offerings"
        offerings={chemicalOfferings}
        backgroundImage={chemicalBG}
      />

      <CTASection />
    </>
  );
};

export default ChemicalPage;
