import React from "react";
import "../components/Footer.css";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Column 1: Company */}
        <div className="footer-col">
          <h4>Company</h4>
          <ul>
            <li><Link to="/company">About Us</Link></li>
            <li><Link to="/careers">Careers</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </div>

        {/* Column 2: Services */}
        <div className="footer-col">
          <h4>Services</h4>
          <ul>
            <li><Link to="/sap-implementation">SAP Implementation</Link></li>
            <li><Link to="/sap-global-rollout-services">SAP Global Rollout Services</Link></li>
            <li><Link to="/s-4hana-migration">S/4HANA Migration</Link></li>
            <li><Link to="/sap-support">SAP Support</Link></li>
          </ul>
        </div>

        {/* Column 3: Get in Touch */}
     <div className="footer-col">
  <h4>Get in Touch</h4>
  <p>
    <FaMapMarkerAlt className="footer-icon" /> <strong>Nagpur:</strong><br />
    1009 B-wing, Lokmat Bhavan,<br />
    Lokmat Square, Ramdaspeth, Nagpur
  </p>
  <p>
    <FaMapMarkerAlt className="footer-icon" /> <strong>Thane:</strong><br />
    Office No. 806, Paradise Tower,<br />
    Naupada, Thane West
  </p>
  <p>
    <FaPhoneAlt className="footer-icon" /> +91 8237963451
  </p>
  <p>
    <FaEnvelope className="footer-icon" /> info@nexus8techlabs.com
  </p>

  <div className="footer-socials">
    <a href="#"><FaFacebook /></a>
    <a href="#"><FaInstagram /></a>
    <a href="#"><FaLinkedin /></a>
  </div>
</div>

      </div>
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Nexus8 Tech Labs Pvt. Ltd. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
