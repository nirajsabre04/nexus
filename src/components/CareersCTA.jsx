import React, { useState } from "react";
import "./CareersCTA.css";
import BG from "../assets/images/S3.jpg"; // Replace with your actual image path

const CareersCTA = () => {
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
    <div
      className="careers-cta"
      style={{ backgroundImage: `url(${BG})` }}
    >
      <div className="cta-overlay">
        <div className="cta-content">
          <h2>
            REGISTER FOR A FREE CONSULTATION AND UNLEASH YOUR ENTERPRISE’S FULL POTENTIAL
          </h2>
          <p>Experience Intelligent Enterprise</p>
        </div>
        <div className="cta-form">
          <form onSubmit={onSubmit}>
            <input type="text" name="name" placeholder="Your Name" required />
            <input type="email" name="email" placeholder="Your Email" required />
            <input
              type="tel"
              name="phone"
              placeholder="Your Contact Number"
              required
            />
            <button type="submit">Begin your transformation journey now</button>
          </form>
       <span className="cta-result">{result}</span>

        </div>
      </div>
    </div>
  );
};

export default CareersCTA;
