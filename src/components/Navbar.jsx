import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";
import Logo from "../assets/Logo2.png"
const Navbar = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  const toggleDropdown = (menu) => {
    setOpenDropdown(openDropdown === menu ? null : menu);
  };

  return (
    <nav className="navbar">
      <div className="nav-logo">
        <Link to="/">
            <img src={Logo} alt="Nexus8 Tech Labs Pvt Ltd Logo" />
        </Link>
      </div>

      <ul className={isMobile ? "nav-links nav-links-mobile" : "nav-links"}>
        <li>
          <Link to="/" onClick={() => setIsMobile(false)}>
            Home
          </Link>
        </li>

        <li className="dropdown">
          <span
            onClick={() => toggleDropdown("industry")}
            className="dropdown-toggle"
          >
            Industry ▾
          </span>
          <ul
            className={`dropdown-menu ${
              openDropdown === "industry" ? "show" : ""
            }`}
          >
            <li>
              <Link to="/chemical-industry" onClick={() => setIsMobile(false)}>
                Chemical
              </Link>
            </li>
            <li>
              <Link to="/automotive-and-auto-components">
                Automotive and Auto Components
              </Link>
            </li>
            <li>
              <Link to="/industrial-machinery-and-equipment-manufacturing">
                Industrial Machinery and Components
              </Link>
            </li>
            <li>
              <Link to="/engineering-procurement-and-construction">
                Engineering, Procurement, and Construction (EPC)
              </Link>
            </li>
             <li>
              <Link to="/life-sciences-and-healthcare">
            Pharma, Life Sciences And Healthcare
              </Link>
            </li>
            <li>
              <Link to="/agribusiness-food-and-livestock">
               Agribusiness, Food, and Livestock
              </Link>
            </li>
             <li>
              <Link to="/metal-foundry-and-mining">
                Metal, Foundry, and Mining
              </Link>
            </li>
            <li>
              <Link to="/oil-gas-and-energy">
                Oil, Gas, and Energy
              </Link>
            </li>
             <li>
              <Link to="/fmcg-and-retail">
               Consumer Products and Retail
              </Link>
            </li>
            <li>
              <Link to="/fintech-and-insurance">
              Banking, Finance and Insurance
              </Link>
            </li>
          </ul>
        </li>

        <li className="dropdown">
          <span
            onClick={() => toggleDropdown("service")}
            className="dropdown-toggle"
          >
            Service ▾
          </span>
          <ul
            className={`dropdown-menu ${
              openDropdown === "service" ? "show" : ""
            }`}
          >
            <li>
              <Link to="/sap-implementation">SAP Implementation</Link>
            </li>
            <li>
              <Link to="/sap-global-rollout-services">SAP Global Rollout Services</Link>
            </li>
            <li>
              <Link to="/s-4hana-migration">S/4HANA Migration</Link>
            </li>
            <li>
              <Link to="/sap-support">SAP Support</Link>
            </li>
          </ul>
        </li>

        <li>
          <Link to="/careers" onClick={() => setIsMobile(false)}>
            Careers
          </Link>
        </li>
        <li>
          <Link to="/company" onClick={() => setIsMobile(false)}>
            Company
          </Link>
        </li>
        <li>
          <Link to="/contact" onClick={() => setIsMobile(false)}>
            Contact Us
          </Link>
        </li>
      </ul>

      <div className="mobile-menu-icon" onClick={() => setIsMobile(!isMobile)}>
        {isMobile ? "✕" : "☰"}
      </div>
    </nav>
  );
};

export default Navbar;
