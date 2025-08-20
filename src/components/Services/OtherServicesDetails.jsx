// src/pages/ServiceDetailPage.jsx
import { useParams } from "react-router-dom";
import services from "./Services.js";
import Breadcrumb from "./Breadcrumb";
import { MdOutlineStar } from "react-icons/md";
import ServicesHighlight from "./ServicesHighlight.jsx";
import ServiceFeatures from "./ServiceFeatures.jsx";
import ServiceIncludes from "./ServiceIncludes.jsx";
import ProcessSteps from "./ProcessSteps.jsx";
import ServiceBenefitSection from "./ServiceBenefitSection.jsx";

const OtherServicesDetails = () => {
  const { slug } = useParams();
  const service = services.find((s) => s.slug === slug);

  if (!service)
    return (
      <p className="text-center text-[#e30613] text-xl mt-10">
        Service not found.
      </p>
    );

  return (
    <div className="w-full max-w-md sm:max-w-2xl md:max-w-4xl lg:max-w-6xl xl:max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 py-6">
      {/* Breadcrumb */}
      <Breadcrumb currentTitle={service.title} />

      {/* 🔹 Title Section */}
      <div>
        <MdOutlineStar className="text-3xl text-red-600 ml-2 sm:ml-6 mb-2" />
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-black mt-0 mb-6 sm:mb-10">
          {service.title}
        </h1>
      </div>

      {/* 🔹 Main Content */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-14 items-start">
        <img
          src={service.image}
          alt={service.title}
          className="w-full h-auto object-cover rounded-md"
        />

        <div>
          <p className="text-base sm:text-lg mb-6 sm:mb-10">
            {service.content}
          </p>

          <ul className="list-disc marker:text-red-600 pl-5 text-base sm:text-lg space-y-2 sm:space-y-3 mb-6">
            {service.points.map((point, idx) => (
              <li key={idx} className="text-black">
                {point}
              </li>
            ))}
          </ul>

          <button className="mt-4 sm:mt-6 w-full md:w-auto text-white px-6 py-3 font-semibold hover:opacity-90 transition rounded-md bg-red-600">
            {service.buttonLabel}
          </button>
        </div>
      </div>

      {/* 🔹 Other Sections */}
      <ServicesHighlight
        Highlight_title={service.Highlight_title}
        paragraph1={service.paragraph1}
        paragraph2={service.paragraph2}
        Highlight_Img={service.Highlight_Img}
      />

      <ServiceFeatures title={service.features_title} features={service.features} />

      <ServiceIncludes title={service.includes_title} includes={service.includes} />

      <ProcessSteps heading={service.step_heading} steps={service.stepsData} />

      <ServiceBenefitSection
        benefit_title={service.benefit_title}
        benefit_image={service.benefit_image}
        benefits={service.benefits}
      />
    </div>
  );
};

export default OtherServicesDetails;
