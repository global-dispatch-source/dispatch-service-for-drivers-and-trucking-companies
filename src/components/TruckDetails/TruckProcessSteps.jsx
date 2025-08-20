import React, { useMemo } from "react";
import "./TruckProcessSteps.css";

const TruckProcessSteps = ({ steps, heading }) => {
  // ✅ Memoize rendering of steps list
  const renderedSteps = useMemo(
    () =>
      steps.map((step, index) => (
        <div key={index} className="step-card">
          <h3>
            {index + 1}. <span>{step.title}</span>
          </h3>
          <hr className="step-divider" />
          <p>{step.process}</p>
        </div>
      )),
    [steps]
  );

  // ✅ Memoize heading structure
  const headingContent = useMemo(
    () => (
      <h2 className="process-heading">
        <span className="heading-black">Optimize Your </span>
        <span className="heading-black">{heading}</span> <br />
        <span className="heading-black">Operations with </span>
        <span className="text-[red]">Global Dispatch</span>
      </h2>
    ),
    [heading]
  );

  return (
    <div className="process-container">
      {headingContent}
      <div className="steps-grid">{renderedSteps}</div>
    </div>
  );
};

export default React.memo(TruckProcessSteps);