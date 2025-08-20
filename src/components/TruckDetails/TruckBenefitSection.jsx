import React, { useMemo } from "react";

const TruckBenefitSection = ({ benefit_title, benefit_image, benefits }) => {
  // ✅ Memoize the benefits list rendering
  const benefitItems = useMemo(
    () =>
      benefits.map((benefit, idx) => (
        <div key={idx} className="border border-gray-300 bg-gray-50 p-3">
          <h3 className="font-bold text-xl ml-3 mb-2">{benefit.heading}</h3>
          <div className="flex items-start gap-2">
            <span className="text-[red] text-lg">■</span>
            <p className="text-[black]">{benefit.text}</p>
          </div>
        </div>
      )),
    [benefits] // recalculates only when `benefits` array changes
  );

  return (
    <div className="max-w-9xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center px-2 py-2">
      {/* Left: Text + Image */}
      <div>
        <h2 className="text-4xl md:text-4xl font-extrabold leading-snug mb-6">
          <span className="text-black">Who</span>{" "}
          <span className="text-[red]">Benefits Most</span>{" "}
          <span className="text-black">From</span> <br />
          {benefit_title} <br />
          <span className="text-blue-600">Services?</span>{" "}
        </h2>

        <img
          src={benefit_image}
          alt={benefit_title}
          className="w-full h-[430px] sm:h-80 md:h-[430px] object-cover shadow-lg"
        />
      </div>

      {/* Right: Benefits List */}
      <div className="flex flex-col gap-4 mt-20 sm:mt-20">{benefitItems}</div>
    </div>
  );
};

// ✅ Memoize the whole component so it only re-renders if props change
export default React.memo(TruckBenefitSection);