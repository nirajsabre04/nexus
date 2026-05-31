import React from "react";
import ReusableHeroCounter from "../../components/ReusableHeroCounter";
import ReusableFeatureSection from "../../components/ReusableFeatureSection";
import SapFeatureGrid from "../../components/SapFeatureGrid";
import ReusableTextSection from "../../components/ReusableTextSection";
import CareersCTA from "../../components/CareersCTA";
import sapBg from "../../assets/images/S1.jpg"; // same background
import img1 from "../../assets/images/A2.webp";
import img2 from "../../assets/images/Careers.webp";
import img3 from "../../assets/images/SAP2.png";
import sapImage from "../../assets/images/SAP2.png";
import ReusableTextImageSection from "../../components/TextImageSection";

const SapGlobalRolloutPage = () => {
  const counters = [
    { label: "Customers", value: 90, suffix: "%" },
    { label: "Satisfied Users Globally", value: 50000 },
    { label: "Certified Resources", value: 80, suffix: "%" },
    { label: "Active Customers", value: 45, suffix: "+" },
  ];

  const features = [
    {
      img: img1,
      heading: "Global Scalability and Security",
      info: "Execute your SAP rollout globally with robust infrastructure, consistent data security, and standardized processes.",
    },
    {
      img: img2,
      heading: "Greenfield / Brownfield",
      info: "We help you choose the best-fit rollout approach — new implementations or system conversions — customized for global needs.",
    },
    {
      img: img3,
      heading: "Global Rollout Expertise",
      info: "Our teams deliver end-to-end SAP rollout services across regions, ensuring compliance, localization, and seamless user adoption.",
    },
  ];

  const grid = [
    { title: "Global Template Design", info: "Develop standard global templates while allowing for local compliance and statutory needs." },
    { title: "Phased Rollout", info: "Deploy your SAP solution in phased waves for smoother transitions across geographies." },
    { title: "Localization & Compliance", info: "Adhere to local tax laws, language, and statutory requirements globally." },
    { title: "Centralized Support", info: "Manage global operations with centralized support and governance models." },
    { title: "Risk Mitigation", info: "Reduce rollout risks through robust change management and global project governance." },
    { title: "Unified Data & Processes", info: "Ensure consistent business processes and data integrity across all regions." },
  ];

  const heading = "SAP GLOBAL ROLLOUT METHODOLOGIES";
  const content = `At Nexus8 Tech Labs , we deliver SAP Global Rollout Services using best practice methodologies to ensure smooth multi-country SAP implementations.

Our proven global rollout approach combines SAP Activate with robust change management, enabling enterprises to deploy SAP solutions consistently across diverse geographies. By developing global templates and local extensions, we balance standardization with localization to meet regional statutory and tax requirements.

Our phased deployment model minimizes disruption to business operations while driving fast time-to-value. Nexus8 Tech Labs  ensures that global rollouts maintain data consistency, compliance, and maximum user adoption through strong governance and stakeholder alignment.

Contact Nexus8 Tech Labs  today to expand your SAP landscape globally and unlock enterprise-wide transformation.`;

  const textheading = "SAP Global Rollout";
  const info = `SAP Global Rollout Services help organizations deploy SAP solutions across multiple countries efficiently. With robust project governance, localization, and compliance management, companies standardize core business processes globally while addressing local statutory needs.`;

  return (
    <>
      <ReusableHeroCounter
        backgroundImage={sapBg}
        heading="SAP Global Rollout Services"
        counters={counters}
      />
      <ReusableTextImageSection
        heading={textheading}
        info={info}
        image={sapImage}
      />
      <ReusableFeatureSection
        sectionHeading="Infonix’s SAP Global Rollout Services"
        features={features}
      />
      <SapFeatureGrid
        heading="Expand globally with Infonix’s SAP Global Rollout Services."
        features={grid}
      />
      <ReusableTextSection
        heading={heading}
        content={content}
      />
      <CareersCTA />
    </>
  );
};

export default SapGlobalRolloutPage;
