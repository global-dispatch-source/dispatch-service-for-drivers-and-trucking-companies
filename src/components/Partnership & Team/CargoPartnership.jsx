import partnershipbgImage from "../../assets/Partnership_bg.png";
import { Link } from "react-router-dom";
import { memo, useMemo } from "react";

const CargoPartnership = () => {
  const bgStyle = useMemo(
    () => ({ backgroundImage: `url(${partnershipbgImage})` }),
    []
  );

  return (
    <section className="relative w-full h-[250px] sm:h-[300px] md:h-[400px] lg:h-[450px] flex items-center justify-center text-center">
      {/* Background image */}
      <div className="absolute inset-0 bg-center bg-cover" style={bgStyle}>
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-60"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-xl sm:max-w-2xl px-4">
        <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-white mb-4">
          Transparent Partnership
        </h2>
        <p className="text-white text-sm sm:text-base mb-6">
          We provide you with all information on loads, rates, and work conditions
        </p>
        <Link to="/contact-us">
          <button className="bg-[#ff0000] hover:bg-blue-600 text-white font-semibold py-2 px-4 sm:px-6">
            Contact Us now
          </button>
        </Link>
      </div>
    </section>
  );
};

export default memo(CargoPartnership);