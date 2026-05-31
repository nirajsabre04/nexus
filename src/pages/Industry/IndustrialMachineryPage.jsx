import React from "react";
import IndustryHero from "../../components/IndustryHero";
import IndustrySolutions from "../../components/IndustrySolutions";
import KeyOfferings from "../../components/KeyOfferings";
import CTASection from "../../components/CTASection";

import { FaCogs, FaRecycle, FaExchangeAlt, FaChartLine, FaGlobe } from "react-icons/fa";
import { FaTools, FaNetworkWired, FaRobot, FaUsers, FaLeaf, FaDraftingCompass } from "react-icons/fa";

import machineryImage from "../../assets/images/Machinery.webp"; // ✅ Replace with your hero image
import machineryBG from "../../assets/images/MachineryBG.webp"; // ✅ Replace with your sticky BG image

const machinerySolutions = [
  {
    icon: <FaCogs />,
    heading: "Optimized Production Processes",
    content: "Boost operational efficiency with advanced manufacturing workflows tailored for machinery and equipment production."
  },
  {
    icon: <FaRecycle />,
    heading: "Sustainable Manufacturing",
    content: "Implement eco-friendly practices and technologies to minimize waste and energy consumption."
  },
  {
    icon: <FaExchangeAlt />,
    heading: "Flexible Supply Chain Networks",
    content: "Adapt to shifting market demands with robust, agile supply chain management."
  },
  {
    icon: <FaChartLine />,
    heading: "Innovation through Data",
    content: "Leverage analytics and IoT to monitor performance and drive continuous improvement."
  },
  {
    icon: <FaGlobe />,
    heading: "Global Standards Compliance",
    content: "Ensure compliance with international quality and safety standards for machinery manufacturing."
  }
];

const machineryOfferings = [
  {
    icon: <FaTools />,
    title: "Custom ERP Solutions",
    description: "Manage complex machinery production cycles with specialized ERP systems."
  },
  {
    icon: <FaNetworkWired />,
    title: "Connected Supply Chains",
    description: "Digitize your supply network for real-time tracking and better coordination."
  },
  {
    icon: <FaRobot />,
    title: "Smart Automation",
    description: "Integrate automation and robotics to streamline repetitive tasks and boost precision."
  },
  {
    icon: <FaUsers />,
    title: "Customer-Centric Products",
    description: "Deliver machinery solutions that align with customer requirements and market trends."
  },
  {
    icon: <FaLeaf />,
    title: "Eco-Smart Practices",
    description: "Embed sustainability into manufacturing and logistics operations."
  },
  {
    icon: <FaDraftingCompass />,
    title: "Precision Engineering",
    description: "Leverage advanced engineering and design tools for high-performance equipment."
  }
];

const IndustrialMachineryPage = () => {
  return (
    <>
      <IndustryHero
        image={machineryImage}
        heading="Industrial Machinery & Equipment Manufacturing"
        subheading="Empowering Precision, Performance, and Sustainability"
        content="Nexus8 Tech Labs Pvt Ltd empowers machinery and equipment manufacturers with innovative ERP and IT solutions that drive precision, optimize production, and ensure global competitiveness."
      />

      <IndustrySolutions
        title="Our Machinery Solutions Lead To:"
        solutions={machinerySolutions}
      />

      <KeyOfferings
        heading="Our Key Offerings"
        offerings={machineryOfferings}
        backgroundImage={machineryBG}
      />

      <CTASection />
    </>
  );
};

export default IndustrialMachineryPage;
