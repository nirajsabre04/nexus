import React from "react";
import IndustryHero from "../../components/IndustryHero";
import IndustrySolutions from "../../components/IndustrySolutions";
import KeyOfferings from "../../components/KeyOfferings";
import CTASection from "../../components/CTASection";

import {
  FaCreditCard,
  FaShieldAlt,
  FaExchangeAlt,
  FaChartLine,
  FaRegCheckCircle
} from "react-icons/fa";

import {
  FaCogs,
  FaNetworkWired,
  FaRobot,
  FaUsers,
  FaKey,
  FaLock
} from "react-icons/fa";

import fintechHeroImage from "../../assets/images/Banking.webp"; // ✅ Replace with your hero image
import fintechBG from "../../assets/images/BankingBG.webp"; // ✅ Replace with your sticky BG

const fintechSolutions = [
  {
    icon: <FaCreditCard />,
    heading: "Seamless Digital Payments",
    content:
      "Enable secure, fast, and convenient digital payment solutions for consumers and businesses alike."
  },
  {
    icon: <FaShieldAlt />,
    heading: "Robust Risk & Compliance",
    content:
      "Ensure regulatory compliance and mitigate risks with advanced governance and monitoring tools."
  },
  {
    icon: <FaExchangeAlt />,
    heading: "Integrated Financial Ecosystems",
    content:
      "Build interconnected financial ecosystems that enable smooth transactions and services."
  },
  {
    icon: <FaChartLine />,
    heading: "Data-Driven Insights",
    content:
      "Use AI and analytics to gain deeper customer insights and personalize financial offerings."
  },
  {
    icon: <FaRegCheckCircle />,
    heading: "Enhanced Customer Trust",
    content:
      "Boost customer confidence with secure systems and transparent processes."
  }
];

const fintechOfferings = [
  {
    icon: <FaCogs />,
    title: "Core Banking Solutions",
    description:
      "Modernize banking operations with agile, scalable core banking platforms."
  },
  {
    icon: <FaNetworkWired />,
    title: "API & Open Banking",
    description:
      "Enable seamless integrations and partnerships through secure APIs and open banking frameworks."
  },
  {
    icon: <FaRobot />,
    title: "AI & Fraud Detection",
    description:
      "Use AI to detect and prevent fraudulent activities in real-time."
  },
  {
    icon: <FaUsers />,
    title: "Customer Relationship Management",
    description:
      "Deliver exceptional customer experiences with robust CRM and engagement tools."
  },
  {
    icon: <FaKey />,
    title: "Insurance Policy Management",
    description:
      "Digitize policy lifecycle management, claims processing, and customer servicing for insurers."
  },
  {
    icon: <FaLock />,
    title: "Cybersecurity Solutions",
    description:
      "Safeguard sensitive financial data with state-of-the-art cybersecurity frameworks."
  }
];

const FintechAndInsurancePage = () => {
  return (
    <>
      <IndustryHero
        image={fintechHeroImage}
        heading="Fintech and Insurance"
        subheading="Empowering Financial Institutions with Next-Gen Digital Solutions"
        content="Nexus8 Tech Labs Pvt Ltd delivers cutting-edge ERP and digital solutions for banks, fintech companies, and insurers. We help modernize core operations, enhance security, and create trusted, customer-centric financial experiences."
      />

      <IndustrySolutions
        title="Our Fintech & Insurance Solutions Lead To:"
        solutions={fintechSolutions}
      />

      <KeyOfferings
        heading="Our Key Offerings"
        offerings={fintechOfferings}
        backgroundImage={fintechBG}
      />

      <CTASection />
    </>
  );
};

export default FintechAndInsurancePage;
