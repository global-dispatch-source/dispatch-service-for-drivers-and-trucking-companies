import React, { useMemo } from "react";

const TruckFeatures = ({ title, features }) => {
  // ✅ Memoize the mapped feature list
  const renderedFeatures = useMemo(
    () =>
      features.map((feature, idx) => (
        <div
          key={idx}
          style={{ borderTop: "2px solid red" }}
          className="bg-gray-50 border border-gray-300 p-4 sm:p-6 md:p-8 flex flex-col justify-between text-center"
        >
          <h3
            style={{ color: "black" }}
            className="text-lg sm:text-xl md:text-1xl font-bold mb-3 sm:mb-4"
          >
            {feature.heading}
          </h3>
          <p className="text-gray-700 text-sm sm:text-base md:text-sm leading-relaxed">
            {feature.text}
          </p>
        </div>
      )),
    [features] // 🔑 Only re-run when features array changes
  );

  return (
    <div className="max-w-8xl mx-auto px-4 sm:px-6 md:px-12 py-8 sm:py-12">
      {/* Section Title */}
      <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-center text-black mb-8 sm:mb-12">
        <span style={{ color: "black" }}> Why Opt </span>{" "}
        <span style={{ color: "red" }}>Global</span>{" "} 
        <span className="text-blue-600">Dispatch</span> <br />
        {title}
      </h2>

      {/* Features Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
        {renderedFeatures}
      </div>
    </div>
  );
};

// ✅ Prevents re-render unless props actually change
export default React.memo(TruckFeatures);