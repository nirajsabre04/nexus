import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Service from "./pages/Service";
import Careers from "./pages/Careers";
import Company from "./pages/Company";
import Contact from "./pages/Contact";
import Footer from "./components/Footer";
import Automative from "./pages/Industry/Automotive";
import Chemical from "./pages/Industry/ChemicalPage";
import IndustrialMachineryPage from "./pages/Industry/IndustrialMachineryPage";
import EPCPage from "./pages/Industry/EPCPage";
import LifeSciencesHealthcarePage from "./pages/Industry/LifeSciencesHealthcarePage";
import AgriBusinessFoodLivestockPage from "./pages/Industry/AgriBusinessFoodLivestockPage";
import MetalFoundryMiningPage from "./pages/Industry/MetalFoundryMiningPage";
import OilGasEnergyPage from "./pages/Industry/OilGasEnergyPage";
import FMCGAndRetailPage from "./pages/Industry/FMCGAndRetailPage";
import FintechAndInsurancePage from "./pages/Industry/FintechAndInsurancePage";
import SapImplementationPage from "./pages/Services/SAPImplementation.jsx";
import SapGlobalRolloutPage from "./pages/Services/SapGlobalRolloutPage.jsx";
import SapSupportPage from "./pages/Services/SapSupportPage.jsx";
import S4HanaMigrationPage from "./pages/Services/S4HanaMigrationPage.jsx";
function App() {
  return (
    <>
      <Navbar />
      <div style={{ marginTop: "80px", padding: "20px" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/automotive-and-auto-components"
            element={<Automative />}
          />
          <Route path="/chemical-industry" element={<Chemical />} />
          <Route
            path="/industrial-machinery-and-equipment-manufacturing"
            element={<IndustrialMachineryPage />}
          />
          <Route
            path="/engineering-procurement-and-construction"
            element={<EPCPage />}
          />
          <Route
            path="/life-sciences-and-healthcare"
            element={<LifeSciencesHealthcarePage />}
          />
          <Route
            path="/agribusiness-food-and-livestock"
            element={<AgriBusinessFoodLivestockPage />}
          />
          <Route
            path="/metal-foundry-and-mining"
            element={<MetalFoundryMiningPage />}
          />
          <Route path="/oil-gas-and-energy" element={<OilGasEnergyPage />} />
          <Route path="/fmcg-and-retail" element={<FMCGAndRetailPage />} />
          <Route
            path="/fintech-and-insurance"
            element={<FintechAndInsurancePage />}
          />
           <Route
            path="/sap-implementation"
            element={<SapImplementationPage />}
          />
            <Route
            path="/sap-global-rollout-services"
            element={<SapGlobalRolloutPage />}
          />
           <Route
            path="/s-4hana-migration"
            element={<S4HanaMigrationPage/>}
          />
           <Route
            path="/sap-support"
            element={<SapSupportPage/>}
          />
          <Route path="/service" element={<Service />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/company" element={<Company />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
      <Footer />
    </>
  );
}

export default App;
