import React from "react";
import "./IndustrySolutions.css";

const IndustrySolutions = ({ title, solutions }) => {
  return (
    <section className="industry-solutions">
      <div className="solutions-header">
        <h2>{title}</h2>
      </div>
      <div className="solutions-grid">
        {solutions.map((sol, index) => (
          <div className="solution-card" key={index}>
            <div className="solution-icon">{sol.icon}</div>
            <h3>{sol.heading}</h3>
            <p>{sol.content}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default IndustrySolutions;
