import React from "react";
import IndustryHero from "../../components/IndustryHero";
import IndustrySolutions from "../../components/IndustrySolutions";
import KeyOfferings from "../../components/KeyOfferings";
import CTASection from "../../components/CTASection";

import { FaHeartbeat, FaRecycle, FaExchangeAlt, FaChartLine, FaShieldAlt } from "react-icons/fa";
import { FaCogs, FaNetworkWired, FaMicroscope, FaUsers, FaLeaf, FaRegCheckCircle } from "react-icons/fa";

import lsHeroImage from "../../assets/images/HealthBG.webp"; // ✅ Replace with your Life Sciences hero image
import lsBG from "../../assets/images/Health.webp"; // ✅ Replace with your sticky background image

const lsSolutions = [
  {
    icon: <FaHeartbeat />,
    heading: "Patient-Centric Care",
    content: "Enhance patient outcomes with integrated systems that enable personalized and efficient care delivery."
  },
  {
    icon: <FaRecycle />,
    heading: "Sustainable Operations",
    content: "Adopt green practices in labs, production, and distribution to meet regulatory and environmental standards."
  },
  {
    icon: <FaExchangeAlt />,
    heading: "Agile Supply Chain",
    content: "Ensure timely delivery of critical medical supplies and pharmaceuticals with dynamic supply chain solutions."
  },
  {
    icon: <FaChartLine />,
    heading: "Data-Driven Innovation",
    content: "Use advanced analytics and AI to accelerate drug discovery, research, and development."
  },
  {
    icon: <FaShieldAlt />,
    heading: "Regulatory Compliance & Safety",
    content: "Stay compliant with stringent healthcare regulations while maintaining patient data security."
  }
];

const lsOfferings = [
  {
    icon: <FaCogs />,
    title: "Specialized ERP for Life Sciences",
    description: "Manage research, trials, production, and distribution with ERP modules tailored for the life sciences sector."
  },
  {
    icon: <FaNetworkWired />,
    title: "Integrated Supply Networks",
    description: "Build transparent and resilient supply chains for pharmaceuticals and healthcare products."
  },
  {
    icon: <FaMicroscope />,
    title: "Accelerated R&D Innovation",
    description: "Support faster research and development cycles with AI and data-driven insights."
  },
  {
    icon: <FaUsers />,
    title: "Enhanced Patient Experiences",
    description: "Deliver care solutions that focus on patient wellbeing and satisfaction."
  },
  {
    icon: <FaLeaf />,
    title: "Sustainability & Compliance",
    description: "Embed eco-friendly practices and comply with global health and safety standards."
  },
  {
    icon: <FaRegCheckCircle />,
    title: "Quality & Safety Assurance",
    description: "Ensure product quality and patient safety with robust compliance and monitoring."
  }
];

const LifeSciencesHealthcarePage = () => {
  return (
    <>
      <IndustryHero
        image={lsHeroImage}
        heading="Life Sciences and Healthcare"
        subheading="Empowering Better Healthcare and Life Sciences Innovation"
        content="Nexus8 Tech Labs Pvt Ltd delivers comprehensive ERP and IT solutions for the life sciences and healthcare industries. Drive research, ensure compliance, and enhance patient care with technologies that foster innovation and sustainability."
      />

      <IndustrySolutions
        title="Our Life Sciences & Healthcare Solutions Lead To:"
        solutions={lsSolutions}
      />

      <KeyOfferings
        heading="Our Key Offerings"
        offerings={lsOfferings}
        backgroundImage={lsBG}
      />

      <CTASection />
    </>
  );
};

export default LifeSciencesHealthcarePage;
