import React from "react";
import ReusableHeroCounter from "../../components/ReusableHeroCounter";
import ReusableFeatureSection from "../../components/ReusableFeatureSection";
import SapFeatureGrid from "../../components/SapFeatureGrid";
import ReusableTextSection from "../../components/ReusableTextSection";
import CareersCTA from "../../components/CareersCTA";
import sapBg from "../../assets/images/S1.jpg"; // your image
import img1 from "../../assets/images/A2.webp";
import img2 from "../../assets/images/Careers.webp";
import img3 from "../../assets/images/SAP1.png";
import sapImage from "../../assets/images/SAP.webp";
import ReusableTextImageSection from "../../components/TextImageSection";
const SapImplementationPage = () => {
  const counters = [
    { label: "Customers", value: 90, suffix: "%" },
    { label: "Satisfied Users Globally", value: 50000 },
    { label: "Certified Resources", value: 80, suffix: "%" },
    { label: "Active Customers", value: 45, suffix: "+" },
  ];

  const features = [
    {
      img: img1,
      heading: "Scalability, Transparency, and Security",
      info: "Achieve greater efficiency with scalable infrastructure, transparent processes, and robust data security provided by SAP software.",
    },
    {
      img: img2,
      heading: "Greenfield / Brownfield",
      info: "Whether you're an existing SAP user or new to SAP solutions, we offer tailored implementation approaches to suit your needs.",
    },
    {
      img: img3,
      heading: "SAP Implementation with Automatic Infotech",
      info: "Our expert teams help you navigate SAP technologies and solutions to implement individual modules or complex SAP S/4HANA systems effectively.",
    },
  ];
  const grid = [
    { title: "SAP Best Practices", info: "Deployment of SAP best practices. Working closely with stakeholders and decision makers to deploy proven SAP project methodologies." },
    { title: "Greater Efficiency", info: "Automate mundane tasks, reduce administrative costs, and improve operational efficiency." },
    { title: "Scalability and Customization", info: "SAP solutions grow with your company, offering flexibility and rapid adaptation to your evolving needs." },
    { title: "Advanced Reporting", info: "Make informed decisions and accurate predictions with advanced SAP reporting tools." },
    { title: "Enhanced Data Security", info: "Ensure the security and accuracy of all company data with SAP solutions." },
    { title: "Performance Improvements", info: "Experience significant increases in income, sales, and business process automation." },
  ];
   const heading = "SAP IMPLEMENTATION METHODOLOGIES";
  const content = `At Nexus8 Tech Labs, we leverage SAP best practice methodologies such as SAP Activate and ASAP (Accelerated SAP) to drive efficient and effective SAP implementation projects.

SAP Activate offers a structured framework with pre-built solutions, best practices, and configuration tools, enabling us to expedite implementation and minimize risks across on premise, cloud, or hybrid environments. Complemented by the phased approach of ASAP methodology, we ensure rapid deployment and value realization, maintaining focus on quality and customer satisfaction. Additionally, our ability to tailor a hybrid approach allows us to address the specific needs of each organization, maximizing the benefits of SAP solutions while minimizing disruptions to business operations. Through these methodologies, we accelerate the development and implementation of SAP solutions, delivering tangible business value and driving our clients’ success.

Contact Nexus8 Tech Labs today to elevate your business with SAP services.`;
  const textheading = "SAP";
  const info = `SAP is a fully integrated software solution that helps enterprises of all sizes manage their business operations, intelligence, decision-making, and digitization. SAP’s flagship enterprise resource planning (ERP) software products, SAP ERP Central Component (ECC), and S/4HANA have become the standard for managing and executing business strategy, with 77% of the world’s transaction revenue occurring through SAP.`;
  return (
    <>
    <ReusableHeroCounter 
      backgroundImage={sapBg}
      heading="SAP Implementation"
      counters={counters}
    />
        <ReusableTextImageSection
      heading={textheading}
      info={info}
      image={sapImage}
    />
    <ReusableFeatureSection
      sectionHeading="Infonix’s SAP Implementation Services"
      features={features}
    />
     <SapFeatureGrid
      heading="Unlock efficiency, productivity and seamless operations with Infonix’s SAP implementation services."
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

export default SapImplementationPage;
