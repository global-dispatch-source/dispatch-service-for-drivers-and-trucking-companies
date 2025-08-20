import "./ProcessSteps.css"; // External styling

const ProcessSteps = ({ steps, heading }) => {
  return (
    <div className="process-container sm:px-8 md:px-16">
      <h2 className="process-heading sm:text-4xl md:text-5xl">
          <span style={{ color: "red" }}>Step by Step:</span> <br />
        <span className="heading-black">{heading}</span> <br />
        <span className="heading-black">Services Works</span>
      </h2>

      <div className="steps-grid">
        {steps.map((step, index) => (
          <div key={index} className="step-card">
            <h3 className="sm:text-2xl">
              {index + 1}. <span>{step.title}</span>
            </h3>
            <hr className="step-divider" />
            <p className="sm:text-lg">{step.process}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProcessSteps;