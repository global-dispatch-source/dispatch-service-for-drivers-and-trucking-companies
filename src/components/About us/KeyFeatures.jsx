const features = [
  {
    title: (
      <>
        <span className="text-[red] font-semibold">Fast</span> LLC Or Corporation
      </>
    ),
    description: "Setup in Delaware, Wyoming, or any U.S. state",
  },
  {
    title: (
      <>
        <span className="text-[red] font-semibold">Complete</span> Trailer Registration
      </>
    ),
    description: "Including apportioned plates",
  },
  {
    title: (
      <>
        <span className="text-[red] font-semibold">Heavy</span> Highway Vehicle
      </>
    ),
    description: "Use tax (HVUT) filing and compliance",
  },
  {
    title: (
      <>
        <span className="text-[red] font-semibold">Registered</span> Agent And Compliance
      </>
    ),
    description: "Reminders available",
  },
  {
    title: (
      <>
        <span className="text-[red] font-semibold">Integration</span> With Accounting
      </>
    ),
    description: "Global Dispatch’s dispatch, billing, and accounting services",
  },
];

const KeyFeatures = () => {
  return (
    <section className="py-12 bg-white mt-20">
      {/* Section Heading */}
      <div className="text-center mb-12 px-4">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-snug">
          <span className="text-[red]">Key Features</span>{" "}
          <span className="text-black">of Our</span> <br />
          <span className="text-black">Company Formation Solution</span>
        </h2>
      </div>

      {/* Features Grid */}
      <div className="w-[90%] md:w-[80%] mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-6 px-2 sm:px-4">
        {features.map((feature, index) => (
          <div
            key={index}
            className="border-l-2 border-[red] bg-gray-50 p-5 shadow-sm hover:shadow-md transition duration-300"
          >
            <h3 className="text-base font-semibold mb-3">{feature.title}</h3>
            <div className="h-[1px] bg-gray-300 mb-4"></div>
            <p className="text-gray-600 text-sm leading-relaxed">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default KeyFeatures;