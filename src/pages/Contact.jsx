import React, { useState } from "react";
import "./Contact.css";
import S1 from "../assets/images/Contact.webp";

const Contact = () => {
  const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "8e0c60c9-1c52-481d-9d56-b7adfa980f0d");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };

  return (
    <div className="contact-page">
      {/* Top banner image */}
      <div className="contact-banner">
        <img src={S1} alt="Contact Us" />
      </div>

      {/* Info boxes */}
      <div className="contact-info">
        <div className="info-box">
          <h3>Office Address - Nagpur</h3>
          <p>
            1009 B-wing, Lokmat Bhavan, Lokmat Square,
            <br />
            Ramdaspeth, Nagpur
          </p>
        </div>

        <div className="info-box">
          <h3>Office Address - Thane</h3>
          <p>
            Office No. 806, Paradise Tower,
            <br />
            Naupada, Thane West
          </p>
        </div>

        <div className="info-box">
          <h3>Email Us</h3>
          <p>info@nexus8techlabs.com</p>
        </div>

        <div className="info-box">
          <h3>Give Us a Call</h3>
          <p>+91 8237963451</p>
        </div>
      </div>

      {/* Main contact message */}
      <div className="contact-message">
        <h2>Connect with Our Sales & Marketing Team</h2>
        <p>
          Reach out to us to discover how we can empower your business and
          achieve your goals together. Whether you need guidance, have
          inquiries, or require tailored solutions, our dedicated team is ready
          to assist you with exceptional service and expertise.
        </p>
      </div>

      {/* Contact Form */}
      <div className="contact-main">
        <div className="contact-form">
          <h3>Contact Form</h3>
          <form onSubmit={onSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              required
            />
            <input
              type="tel"
              name="phone"
              placeholder="Your Contact Number"
              required
            />
            <textarea
              name="message"
              placeholder="Your Message"
              required
            ></textarea>
            <button type="submit">Send Message</button>
          </form>
          <span>{result}</span>
        </div>
      </div>
    </div>
  );
};

export default Contact;
