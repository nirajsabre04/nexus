import React from "react";
import IndustryHero from "../../components/IndustryHero";
import automotiveImage from "../../assets/images/Automotive.webp"; // Replace with your image path
import IndustrySolutions from "../../components/IndustrySolutions";
import { FaIndustry, FaLeaf, FaExchangeAlt, FaChartLine, FaGlobe } from "react-icons/fa";
import CTASection from "../../components/CTASection";
import { FaCogs, FaNetworkWired, FaRobot, FaUsers, FaWrench } from "react-icons/fa";
import KeyOfferings from "../../components/KeyOfferings"
import myBG from "../../assets/images/MachineryBG.webp";

const automotiveSolutions = [
  {
    icon: <FaIndustry />,
    heading: "Efficient Production Workflows",
    content: "Streamline automotive manufacturing with precise ERP systems that reduce waste and enhance productivity."
  },
  {
    icon: <FaLeaf />,
    heading: "Eco-Conscious Manufacturing",
    content: "Integrate sustainable practices into your production processes to meet environmental regulations and customer expectations."
  },
  {
    icon: <FaExchangeAlt />,
    heading: "Dynamic Supply Chain Management",
    content: "Create agile supply chains that quickly adapt to fluctuations in demand and supply, ensuring continuity and resilience."
  },
  {
    icon: <FaChartLine />,
    heading: "Data-Driven Product Development",
    content: "Use data and AI to drive innovation, creating vehicles and components that align with consumer trends."
  },
  {
    icon: <FaGlobe />,
    heading: "Holistic Compliance and Sustainability",
    content: "Ensure all aspects of your operations adhere to global standards for sustainability and environmental impact."
  }
];
const automotiveOfferings = [
  {
    icon: <FaCogs />,
    title: "Advanced ERP Systems",
    description: "Elevate your manufacturing processes with ERP systems designed for the complexities of the automotive sector."
  },
  {
    icon: <FaNetworkWired />,
    title: "Digital Supply Chain Solutions",
    description: "Build a robust and responsive supply network that keeps pace with market demands."
  },
  {
    icon: <FaRobot />,
    title: "AI-Enhanced Innovation",
    description: "Leverage artificial intelligence to optimize production and supply chain operations, driving continuous improvement."
  },
  {
    icon: <FaUsers />,
    title: "Enhanced Customer Experiences",
    description: "Deliver tailored automotive solutions that resonate with today’s consumers, driven by cutting-edge technology."
  },
  {
    icon: <FaLeaf />,
    title: "Sustainability Integration",
    description: "Embed sustainable practices into every facet of your operations, ensuring long-term compliance and success."
  },
  {
    icon: <FaWrench />,
    title: "Precision Engineering",
    description: "Innovate with advanced engineering solutions that meet the rigorous demands of automotive manufacturing."
  }
];
const AutomotivePage = () => {
  return (
    <>
      <IndustryHero
        image={automotiveImage}
        heading="Automotive and Auto Components"
        subheading="Driving Innovation and Efficiency in Automotive Manufacturing!"
        content="Nexus8 Tech Labs Pvt Ltd offers comprehensive ERP and IT solutions that fuel innovation, boost operational efficiency, and promote sustainability in the automotive industry. Our solutions are crafted to keep you ahead in a rapidly evolving market, ensuring your operations are both effective and environmentally responsible."
      />
      <IndustrySolutions
        title="Our Automotive Solutions Lead To:"
        solutions={automotiveSolutions}
      />
      <KeyOfferings
      heading="Our Key Offerings"
      offerings={automotiveOfferings}
      backgroundImage={myBG}
    />
      <CTASection />

    </>
    
  );
};

export default AutomotivePage;
