// src/components/ServiceFeatures.jsx
const ServiceFeatures = ({ title, features }) => {
  return (
    <div className="max-w-8xl mx-auto px-4 py-12">
      {/* Section Title */}
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center text-black mb-14 leading-snug">
        <span style={{ color: "black" }}> Why Choose</span>{" "}
        <span style={{ color: "red" }}>Global</span>{" "} 
        <span className="text-blue-600">Dispatch</span> <br />
        {title}
      </h2>

      {/* Features Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature, idx) => (
          <div
            key={idx}
            className="bg-gray-50 border border-gray-300 p-6 sm:p-8 flex flex-col justify-between text-center"
            style={{ borderTop: "2px solid red" }}
          >
            <h3 className="text-xl sm:text-lg md:text-xl font-bold mb-4 break-words text-black">
              {feature.heading}
            </h3>
            <p className="text-gray-700 text-sm sm:text-xs md:text-sm leading-relaxed break-words">
              {feature.text}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ServiceFeatures;