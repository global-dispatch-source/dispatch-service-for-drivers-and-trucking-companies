import { memo, useMemo } from "react";
import { Link } from "react-router-dom";
import backgroundImage from "../../assets/highway_img.png";

const PartnerShipAdd = () => {
  const sectionStyle = useMemo(
    () => ({
      backgroundImage: `url(${backgroundImage})`,
    }),
    []
  );

  return (
    <section
      className="relative h-[600px] sm:h-[700px] md:h-screen bg-cover bg-center shadow-md flex items-center justify-center"
      style={sectionStyle}
    >
      {/* White-to-black overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-white via-black/90 to-black opacity-90"></div>
      </div>

      {/* Centered Content */}
      <div className="relative z-20 text-center text-white px-4 sm:px-6 md:px-0 max-w-2xl">
        <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold leading-snug mb-4">
          Don’t drive empty
          <br /> Drive with Global
        </h1>
        <p className="text-base sm:text-lg md:text-xl text-gray-300 mb-6">
          We’ll help you earn more — and stress less
        </p>
        <Link to="/contact-us">
          <button className="bg-[#ff0000] hover:bg-red-700 text-white font-semibold px-6 py-3 shadow-lg transition duration-300 text-sm sm:text-base">
            Get your free setup
          </button>
        </Link>
      </div>
    </section>
  );
};

export default memo(PartnerShipAdd);