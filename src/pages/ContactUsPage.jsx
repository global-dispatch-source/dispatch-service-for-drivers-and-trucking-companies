import { Link } from "react-router-dom";
import { IoMdArrowForward } from "react-icons/io";
import { MdOutlineStar } from "react-icons/md";
import OperationalHours from "../components/StatsSection/OperationalHours";

const ContactUs = () => {
  return (
    <div className="px-4 sm:px-8 lg:px-20 py-12 space-y-12">
      {/* 🔹 Breadcrumb */}
      <div className="text-lg text-black font-semibold flex items-center gap-2 ml-16 sm:ml-6 md:ml-10 lg:ml-20">
        <Link to="/" className="hover:underline">
        Home
        </Link>
        <IoMdArrowForward className="text-black" />
        <span className="text-black font-normal">Contact us</span>
      </div>

      {/* 🔹 Title Section */}
      <div className="flex flex-col items-center text-center">
        <MdOutlineStar className="text-[#ff0000] text-3xl mb-1" />
        <h1 className="text-7xl sm:text-7xl font-bold text-black -mt-2">
          Contact us
        </h1>
        <h1 className="text-base font-normal text-gray-600 mt-2 max-w-3xl">
          If you have any questions or you’d like to find out more about our
          services, please get in touch with
          <span className="text-[red] font-semibold"> Global</span>
          <span className="text-[blue] font-semibold"> Dispatch</span>
        </h1>
      </div>

      <OperationalHours />
    </div>
  );
};

export default ContactUs;