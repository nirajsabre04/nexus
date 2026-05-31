import React, { useEffect, useState } from "react";
import "./ReusableHeroCounter.css";

const ReusableHeroCounter = ({ 
  backgroundImage, 
  heading, 
  counters, 
  primaryColor = "#0B5269", 
  secondaryColor = "#30AECE" 
}) => {
  const [counts, setCounts] = useState(counters.map(() => 0));

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const increments = counters.map(counter => counter.value / steps);

    let currentStep = 0;

    const interval = setInterval(() => {
      currentStep++;
      setCounts(prev =>
        prev.map((count, index) => {
          const nextValue = increments[index] * currentStep;
          return nextValue >= counters[index].value
            ? counters[index].value
            : nextValue;
        })
      );
      if (currentStep >= steps) clearInterval(interval);
    }, duration / steps);

    return () => clearInterval(interval);
  }, [counters]);

  return (
    <div 
      className="sap-hero-counter" 
      style={{ "--primary-color": primaryColor, "--secondary-color": secondaryColor }}
    >
      <div 
        className="sap-hero-section" 
        style={{ backgroundImage: `url(${backgroundImage})` }}
      >
        <h1>{heading}</h1>
      </div>

      <div className="sap-counter-section">
        {counters.map((counter, index) => (
          <div key={index} className="sap-counter-box">
            <h2>
              {Math.round(counts[index])}
              {counter.suffix || ""}
            </h2>
            <p>{counter.label}</p>
          </div>
        ))}
      </div>

      <div className="sap-underline"></div>
    </div>
  );
};

export default ReusableHeroCounter;
