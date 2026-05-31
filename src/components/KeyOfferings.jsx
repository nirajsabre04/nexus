import React from "react";
import "./KeyOfferings.css";

const KeyOfferings = ({ heading, offerings, backgroundImage }) => {
  return (
    <section className="key-offerings">
      <div
        className="offerings-bg"
        style={{
          backgroundImage: `url(${backgroundImage})`,
        }}
      ></div>

      <div className="offerings-content">
        <h2>{heading}</h2>
        <div className="offerings-grid">
          {offerings.map((item, index) => (
            <div className="offering-card" key={index}>
              <div className="offering-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default KeyOfferings;
