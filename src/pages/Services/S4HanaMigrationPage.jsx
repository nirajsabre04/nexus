import React from "react";
import ReusableHeroCounter from "../../components/ReusableHeroCounter";
import ReusableFeatureSection from "../../components/ReusableFeatureSection";
import SapFeatureGrid from "../../components/SapFeatureGrid";
import ReusableTextSection from "../../components/ReusableTextSection";
import CareersCTA from "../../components/CareersCTA";
import sapBg from "../../assets/images/S1.jpg";
import img1 from "../../assets/images/S5.jpg";
import img2 from "../../assets/images/Careers.webp";
import img3 from "../../assets/images/SAP2.png";
import sapImage from "../../assets/images/SAP.webp";
import ReusableTextImageSection from "../../components/TextImageSection";

const S4HanaMigrationPage = () => {
  const counters = [
    { label: "Successful Migrations", value: 120, suffix: "+" },
    { label: "Satisfied Clients", value: 50000 },
    { label: "Certified SAP Experts", value: 80, suffix: "+" },
    { label: "Countries Served", value: 25, suffix: "+" },
  ];

  const features = [
    {
      img: img1,
      heading: "Plan & Prepare",
      info: "Detailed readiness assessment and roadmap to ensure a smooth migration to SAP S/4HANA.",
    },
    {
      img: img2,
      heading: "System Conversion",
      info: "Migrate your existing SAP ECC to S/4HANA using proven brownfield approaches, minimizing risks and downtime.",
    },
    {
      img: img3,
      heading: "Innovation & Optimization",
      info: "Leverage new S/4HANA capabilities to modernize your business processes and drive continuous improvement.",
    },
  ];

  const grid = [
    { title: "Business Value", info: "Unlock real-time insights and advanced analytics with S/4HANA’s in-memory platform." },
    { title: "Performance", info: "Accelerate processes with faster transactions and simplified data models." },
    { title: "User Experience", info: "Benefit from the intuitive SAP Fiori interface for improved productivity." },
    { title: "Flexibility", info: "Deploy S/4HANA on-premise, in the cloud, or in hybrid models." },
    { title: "Lower TCO", info: "Reduce IT landscape complexity and maintenance costs." },
    { title: "Future-Ready", info: "Stay ahead with continuous innovation and regular SAP updates." },
  ];

  const heading = "OUR S/4HANA MIGRATION APPROACH";
  const content = `At Nexus8 Tech Labs , we help businesses migrate from SAP ECC or legacy ERP systems to SAP S/4HANA with minimal disruption and maximum value. 

Our proven migration framework starts with a detailed assessment, followed by planning, preparation, and execution phases. We offer both greenfield and brownfield migration strategies, tailored to your business needs and timelines. 

By leveraging our certified SAP consultants and best practices, we ensure data integrity, regulatory compliance, and optimized performance during and after migration. Nexus8 Tech Labs  empowers your enterprise to harness S/4HANA’s real-time analytics, intelligent automation, and next-gen user experience to drive sustainable growth.

Contact Nexus8 Tech Labs  today to begin your smooth and successful S/4HANA transformation journey.`;

  const textheading = "S/4HANA Migration";
  const info = `SAP S/4HANA is SAP’s next-generation ERP suite designed to help enterprises run simple in a digital economy. Migrating to S/4HANA enables organizations to streamline operations, leverage real-time data, and adopt future-ready innovations.`;

  return (
    <>
      <ReusableHeroCounter
        backgroundImage={sapBg}
        heading="S/4HANA Migration"
        counters={counters}
      />
      <ReusableTextImageSection
        heading={textheading}
        info={info}
        image={sapImage}
      />
      <ReusableFeatureSection
        sectionHeading="Infonix’s S/4HANA Migration Services"
        features={features}
      />
      <SapFeatureGrid
        heading="Modernize your business with a seamless migration to SAP S/4HANA."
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

export default S4HanaMigrationPage;
