import React from "react";
import IndustryHero from "../../components/IndustryHero";
import IndustrySolutions from "../../components/IndustrySolutions";
import KeyOfferings from "../../components/KeyOfferings";
import CTASection from "../../components/CTASection";

import {
  FaTractor,
  FaSeedling,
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

import agriHeroImage from "../../assets/images/Food.webp"; // ✅ Replace with your Agribusiness hero image
import agriBG from "../../assets/images/FoodBG.webp"; // ✅ Replace with your sticky background image

const agriSolutions = [
  {
    icon: <FaTractor />,
    heading: "Smart Farming Operations",
    content:
      "Leverage advanced ERP tools to streamline farm management, resource allocation, and crop planning."
  },
  {
    icon: <FaSeedling />,
    heading: "Sustainable Agriculture",
    content:
      "Adopt eco-friendly practices to boost productivity while preserving soil health and biodiversity."
  },
  {
    icon: <FaExchangeAlt />,
    heading: "Agile Supply Chain",
    content:
      "Ensure seamless distribution of perishable goods with dynamic supply chain solutions."
  },
  {
    icon: <FaChartLine />,
    heading: "Data-Driven Yield Improvement",
    content:
      "Utilize data analytics to enhance yield forecasting, pest management, and resource efficiency."
  },
  {
    icon: <FaShieldAlt />,
    heading: "Food Safety & Compliance",
    content:
      "Meet global food safety standards and ensure product traceability from farm to fork."
  }
];

const agriOfferings = [
  {
    icon: <FaCogs />,
    title: "Advanced Agri ERP Systems",
    description:
      "Manage farms, livestock, food processing, and distribution with ERP systems tailored for agribusiness."
  },
  {
    icon: <FaNetworkWired />,
    title: "Integrated Supply Chains",
    description:
      "Build efficient supply networks that keep food fresh and safe, from harvest to delivery."
  },
  {
    icon: <FaRobot />,
    title: "Precision Farming Technology",
    description:
      "Implement smart devices and IoT solutions for precision agriculture and resource optimization."
  },
  {
    icon: <FaUsers />,
    title: "Improved Stakeholder Engagement",
    description:
      "Connect farmers, distributors, and consumers through transparent digital platforms."
  },
  {
    icon: <FaLeaf />,
    title: "Sustainability Integration",
    description:
      "Embed sustainable farming practices across your operations to meet global environmental goals."
  },
  {
    icon: <FaRegCheckCircle />,
    title: "Quality Assurance & Traceability",
    description:
      "Ensure food quality and safety with end-to-end product tracking and compliance management."
  }
];

const AgriBusinessFoodLivestockPage = () => {
  return (
    <>
      <IndustryHero
        image={agriHeroImage}
        heading="Agribusiness, Food, and Livestock"
        subheading="Empowering Sustainable Farming and Food Supply Chains"
        content="Nexus8 Tech Labs Pvt Ltd delivers ERP and IT solutions designed for modern agribusiness, food production, and livestock management. Boost productivity, ensure sustainability, and maintain food safety with digital solutions that connect every link in your value chain."
      />

      <IndustrySolutions
        title="Our Agribusiness Solutions Lead To:"
        solutions={agriSolutions}
      />

      <KeyOfferings
        heading="Our Key Offerings"
        offerings={agriOfferings}
        backgroundImage={agriBG}
      />

      <CTASection />
    </>
  );
};

export default AgriBusinessFoodLivestockPage;
