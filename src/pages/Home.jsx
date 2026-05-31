import React from "react";
import HomeHero from "../components/HomeHero";
import IndustriesSection from "../components/IndustriesSection";
import About from "../components/AboutHero";
import { FaCar, FaFlask, FaIndustry, FaDraftingCompass, FaHospital, FaLeaf, FaHammer, FaBolt, FaShoppingCart, FaMoneyBill } from "react-icons/fa";
import autoImg from "../assets/images/Automotive.webp";
import chemicalImg from "../assets/images/ChemicalBG.webp";
import machineryImg from "../assets/images/Machinery.webp";
import epcImg from "../assets/images/Engineering.webp";
import pharmaImg from "../assets/images/HealthBG.webp";
import agriImg from "../assets/images/Food.webp";
import metalImg from "../assets/images/Metal.webp";
import energyImg from "../assets/images/OilBG.webp";
import retailImg from "../assets/images/Retail.webp";
import financeImg from "../assets/images/Banking.webp";
import PartnersSlider from "../components/PartnersSlider";

const industries = [
  {
    icon: <FaCar />,
    title: "Automotive and Auto Components",
    description: "Empowering Automotive Industry with Innovation and Excellence to drive a Sustainable and Profitable Mobility Business.",
    image: autoImg,
    link: "/automotive-and-auto-components"
  },
  {
    icon: <FaFlask />,
    title: "Chemical",
    description: "Manage supply chains, batch production, and quality control for operational efficiency and growth with ERP solutions for chemical industry.",
    image: chemicalImg,
    link: "/chemical-industry"
  },
  {
    icon: <FaIndustry />,
    title: "Industrial Machinery and Components",
    description: "Our industrial manufacturing software from SAP helps you scale and simplify operations, improve productivity, and sustainability.",
    image: machineryImg,
    link: "/industrial-machinery-and-equipment-manufacturing"
  },
  {
    icon: <FaDraftingCompass />,
    title: "Engineering, Procurement and Construction",
    description: "Revolutionizing Construction Industry to build bigger, greener projects and manage your property portfolio effectively.",
    image: epcImg,
    link: "/engineering-procurement-and-construction"
  },
  {
    icon: <FaHospital />,
    title: "Pharma, Life Sciences and Healthcare",
    description: "Boost efficiency, cut costs, and enhance quality with real-time inventory and supply chain insights for life sciences and healthcare industry.",
    image: pharmaImg,
    link: "/life-sciences-and-healthcare"
  },
  {
    icon: <FaLeaf />,
    title: "Agribusiness, Food and Livestock",
    description: "Achieve cost-effective transformation and sustainable growth with solutions tailored to the specific needs of the agribusiness and food industry.",
    image: agriImg,
    link: "/agribusiness-food-and-livestock"
  },
  {
    icon: <FaHammer />,
    title: "Metal, Mining & Foundry",
    description: "We specialize in ERP and IT solutions tailored to the unique challenges of the metal, foundry, and mining industries.",
    image: metalImg,
    link: "/metal-foundry-and-mining"
  },
  {
    icon: <FaBolt />,
    title: "Energy, Utilities, Oil & Gas",
    description: "Real-time data integration, streamline complex workflows, and ensure regulatory compliance and reduce operational costs.",
    image: energyImg,
    link: "/oil-gas-and-energy"
  },
  {
    icon: <FaShoppingCart />,
    title: "Consumer Products & Retail",
    description: "Enhance efficiency with ERP solutions tailored for FMCG and retail. Manage inventory, forecast demand, drive real-time cost-effectiveness and growth.",
    image: retailImg,
    link: "/fmcg-and-retail"
  },
  {
    icon: <FaMoneyBill />,
    title: "Banking, Finance and Insurance",
    description: "Our technology supports the digital transformation of financial services, ensuring agility, compliance, and growth in a competitive market.",
    image: financeImg,
    link: "/fintech-and-insurance"
  }
];

const HomePage = () => {
  return (
    <>
    <HomeHero />
    <About/>
    <IndustriesSection
      industries={industries}
      backgroundImage={autoImg} // ✅ Use any hero background image
    />
  <PartnersSlider/>
    </>
  );
};

export default HomePage;
