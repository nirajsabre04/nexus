import React from "react";
import IndustryHero from "../../components/IndustryHero";
import IndustrySolutions from "../../components/IndustrySolutions";
import KeyOfferings from "../../components/KeyOfferings";
import CTASection from "../../components/CTASection";

import {
  FaShoppingCart,
  FaLeaf,
  FaExchangeAlt,
  FaChartLine,
  FaRegSmile
} from "react-icons/fa";

import {
  FaCogs,
  FaNetworkWired,
  FaRobot,
  FaUsers,
  FaBoxOpen,
  FaRegCheckCircle
} from "react-icons/fa";

import fmcgHeroImage from "../../assets/images/Retail.webp"; // ✅ Replace with your FMCG hero image
import fmcgBG from "../../assets/images/RetailBG.webp"; // ✅ Replace with your sticky BG image

const fmcgSolutions = [
  {
    icon: <FaShoppingCart />,
    heading: "Streamlined Retail Operations",
    content:
      "Optimize retail processes with integrated ERP solutions that enhance store performance and inventory accuracy."
  },
  {
    icon: <FaLeaf />,
    heading: "Sustainable Sourcing & Packaging",
    content:
      "Adopt eco-friendly sourcing and packaging solutions to meet evolving consumer and regulatory demands."
  },
  {
    icon: <FaExchangeAlt />,
    heading: "Agile Supply Chain & Distribution",
    content:
      "Build responsive supply chains that quickly adapt to market shifts and consumer demands."
  },
  {
    icon: <FaChartLine />,
    heading: "Data-Driven Consumer Insights",
    content:
      "Leverage real-time analytics to understand consumer trends and tailor offerings effectively."
  },
  {
    icon: <FaRegSmile />,
    heading: "Enhanced Customer Experience",
    content:
      "Deliver seamless shopping experiences across physical and digital channels for maximum customer satisfaction."
  }
];

const fmcgOfferings = [
  {
    icon: <FaCogs />,
    title: "Retail ERP & POS Integration",
    description:
      "Unify retail store management, sales, and inventory with modern ERP and POS solutions."
  },
  {
    icon: <FaNetworkWired />,
    title: "Smart Supply Chain Solutions",
    description:
      "Optimize sourcing, warehousing, and distribution to meet dynamic FMCG market needs."
  },
  {
    icon: <FaRobot />,
    title: "AI & Automation",
    description:
      "Leverage AI to forecast demand, manage inventory, and personalize promotions."
  },
  {
    icon: <FaUsers />,
    title: "Customer Relationship Management",
    description:
      "Build lasting relationships through loyalty programs, personalized offers, and omni-channel engagement."
  },
  {
    icon: <FaBoxOpen />,
    title: "Product Lifecycle Management",
    description:
      "Manage product development, packaging, and shelf-life efficiently and sustainably."
  },
  {
    icon: <FaRegCheckCircle />,
    title: "Quality & Compliance",
    description:
      "Ensure product quality, safety, and regulatory compliance from source to shelf."
  }
];

const FMCGAndRetailPage = () => {
  return (
    <>
      <IndustryHero
        image={fmcgHeroImage}
        heading="FMCG and Retail"
        subheading="Transforming Retail and FMCG with Intelligent Solutions"
        content="Nexus8 Tech Labs Pvt Ltd empowers FMCG and retail businesses with advanced ERP and IT solutions. From sourcing to the shelf, our tools drive operational efficiency, supply chain resilience, and exceptional customer experiences in a competitive market."
      />

      <IndustrySolutions
        title="Our FMCG & Retail Solutions Lead To:"
        solutions={fmcgSolutions}
      />

      <KeyOfferings
        heading="Our Key Offerings"
        offerings={fmcgOfferings}
        backgroundImage={fmcgBG}
      />

      <CTASection />
    </>
  );
};

export default FMCGAndRetailPage;
