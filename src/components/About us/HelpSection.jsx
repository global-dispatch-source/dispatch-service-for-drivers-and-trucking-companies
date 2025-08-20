import { Link } from "react-router-dom";
import { PiPhoneCallBold } from "react-icons/pi";
import { FaStar } from "react-icons/fa6";
import bgImage from "../../assets/Help_bg_Img.png";
import { memo } from "react";

const HelpSection = () => {
  return (
    <section className="py-16 px-6 md:px-20 bg-white">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        
        {/* LEFT CONTENT */}
        <div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
            The Ball is Now in <br />
            <span className="text-[#ff0000]">Your Court</span>
          </h2>
          <p className="mt-4 sm:mt-6 text-gray-800 leading-relaxed">
            Running a trucking business is hard — but you don’t have to do it alone.
            With <strong>Global Dispatch</strong> freight dispatcher team by your side,
            you can focus on driving while we find loads that match your expertise and equipment.
          </p>
        </div>

        {/* RIGHT BOX */}
        <div
          className="relative overflow-hidden min-h-[240px] flex items-center"
          style={{
            backgroundImage: `url(${bgImage})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          {/* Red Overlay (slightly lighter for better visibility of bg) */}
          <div className="absolute inset-0 bg-[#e30613] opacity-70" />

          {/* Content */}
          <div className="relative z-10 p-6 md:p-10 w-full text-white">
            {/* Star icon top right */}
            <div className="absolute top-4 right-4 text-white text-lg">
              <FaStar />
            </div>

            {/* Message */}
            <p className="text-base sm:text-lg md:text-xl font-semibold leading-snug">
              Let’s talk about your needs and how our <br />
              dispatch services for owner operators can help you thrive
            </p>

            {/* CTA Button */}
            <Link
              to="/contact-us"
              className="mt-4 sm:mt-6 inline-flex items-center gap-2 bg-white text-[#ff0000] hover:bg-red-600 hover:text-white font-semibold px-5 py-3 text-sm hover:scale-[1.02] transition-all duration-200"
            >
              <PiPhoneCallBold className="text-lg" />
              Call us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default memo(HelpSection);