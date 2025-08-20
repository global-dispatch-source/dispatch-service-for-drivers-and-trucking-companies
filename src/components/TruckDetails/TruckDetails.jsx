import React, { useMemo } from "react";
import { useParams } from "react-router-dom";
import { MdOutlineStar } from "react-icons/md";
import trucks from "./Trucks.js";
import TruckBreadcrumb from "./TruckBreadcrumb.jsx";
import TrucksHighlight from "./TrucksHighlight.jsx";
import TruckFeatures from "./TruckFeatures.jsx";
import TruckIncludes from "./TruckIncludes.jsx";
import TruckProcessSteps from "./TruckProcessSteps.jsx";
import TruckBenefitSection from "./TruckBenefitSection.jsx";

const TruckDetails = () => {
  const { slug } = useParams();
  const truck = useMemo(() => trucks.find((s) => s.slug === slug), [slug]);

  if (!truck) {
    return (
      <p className="text-center text-[#e30613] text-xl mt-10">
        Truck not found.
      </p>
    );
  }

  const points = useMemo(() => truck.points, [truck.points]);
  const features = useMemo(() => truck.features, [truck.features]);
  const includes = useMemo(() => truck.includes, [truck.includes]);
  const stepsData = useMemo(() => truck.stepsData, [truck.stepsData]);
  const benefits = useMemo(() => truck.benefits, [truck.benefits]);

  return (
    <div className="w-full max-w-md sm:max-w-2xl md:max-w-4xl lg:max-w-6xl xl:max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 py-6">
      <TruckBreadcrumb currentTitle={truck.title} />
      {/* 🔹 Title Section */}
      <div>
        <MdOutlineStar className="text-3xl text-red-600 ml-6 sm:ml-10 mb-1" />
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-black mt-0 mb-6">
          {truck.title}
        </h1>
      </div>

      {/* 🔹 Image + Content */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-14 items-start">
        <img
          src={truck.image}
          alt={truck.title}
          className="w-full h-56 sm:h-72 md:h-96 object-cover rounded-md"
        />

        <div>
          <p className="text-base sm:text-lg mb-6">{truck.content}</p>

          <ul className="list-disc pl-5 text-base sm:text-lg space-y-3 mb-6">
            {points.map((point, idx) => (
              <li key={idx} className="text-black">
                {point}
              </li>
            ))}
          </ul>

          <button className="mt-4 sm:mt-6 text-white px-6 py-3 font-semibold hover:opacity-90 transition rounded-md bg-red-600">
            {truck.buttonLabel}
          </button>
        </div>
      </div>

      {/* 🔹 Sections */}
      <TrucksHighlight
        Highlight_title={truck.Highlight_title}
        paragraph1={truck.paragraph1}
        paragraph2={truck.paragraph2}
        Highlight_Img={truck.Highlight_Img}
      />

      <TruckFeatures title={truck.features_title} features={features} />
      <TruckIncludes title={truck.includes_title} includes={includes} />
      <TruckProcessSteps heading={truck.step_heading} steps={stepsData} />
      <TruckBenefitSection
        benefit_title={truck.benefit_title}
        benefit_image={truck.benefit_image}
        benefits={benefits}
      />
    </div>
  );
};

export default React.memo(TruckDetails);
