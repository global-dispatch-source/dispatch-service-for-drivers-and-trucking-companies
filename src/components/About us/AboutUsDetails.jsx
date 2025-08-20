import { Link } from "react-router-dom";
import { MdOutlineStar } from "react-icons/md";
import { IoMdArrowForward } from "react-icons/io";
import { memo } from "react";
import howtostart from "../../assets/howtostart.png"; // Adjust the path as necessary

const AboutUsDetails = () => {
  return (
    <div className="px-4 sm:px-8 lg:px-20 py-14 relative">
      {/* 🔹 Breadcrumb */}
      <div className="text-base sm:text-lg text-black font-semibold flex items-center gap-2 flex-wrap">
        <Link to="/" className="hover:underline">
          Home
        </Link>
        <IoMdArrowForward className="text-black" />
        <span className="text-black font-normal">About us</span>
      </div>

      {/* 🔹 Title Section */}
      <div className="relative mt-6 mb-1">
        <div className="max-w-3xl z-10">
          <MdOutlineStar className="text-[#ff0000] text-2xl sm:text-3xl ml-6 sm:ml-10 mb-0" />
          
          {/* ✅ Responsive Heading */}
          <h1 className="text-3xl sm:text-5xl lg:text-7xl font-bold text-black -mt-1">
            Company
          </h1>

          {/* ✅ Responsive Paragraph */}
          <h1 className="text-sm sm:text-base font-normal text-black mt-4 leading-relaxed">
            Drive to success with
            <span className="text-[red] font-semibold"> Global</span>
            <span className="text-[blue] font-semibold"> Dispatch </span>
            <span className="text-black">
              that provides dispatching services for owner-operators and truck
              fleets since 2015. We suggest not only searching for loads but an
              array of services for drivers and carrier companies including
              billing, document management, and paperwork, broker and shipper
              communications, SAFETY DOT compliance, and much more.
            </span>
          </h1>
        </div>

        {/* 🔹 Right Image (mobile adjusted) */}
        <div className="absolute right-2 sm:right-16 -top-6 sm:-top-20">
          <img
            src={howtostart}
            alt="Person"
            className="w-32 sm:w-44 lg:w-56 object-contain"
          />
        </div>
      </div>
    </div>
  );
};

export default memo(AboutUsDetails);