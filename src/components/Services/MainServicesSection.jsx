import { Link } from "react-router-dom";
import { MdOutlineStar } from "react-icons/md";
import { IoMdArrowForward } from "react-icons/io";
import FeaturedServiceCard from "../../components/Services/FeaturedServiceCard";
import service1 from "../../assets/ifta.png";
import service2 from "../../assets/accounting.png";
import ServiceCard from "../../components/Services/ServiceCard";

const MainServicesSection = () => {
  return (
    <div className="px-4 sm:px-8 lg:px-20 py-12 space-y-12">
      {/* 🔹 Breadcrumb */}
      <div className="text-lg text-black font-semibold flex items-center gap-2">
        <Link to="/" className="hover:underline">
        Home
        </Link>
        <IoMdArrowForward  className="text-black" />
        <span className="text-black font-normal">Services</span>
      </div>

      {/* 🔹 Title Section */}
      <div>
        <MdOutlineStar className="text-[#ff0000] text-3xl ml-10 mb-0" />
        <h1 className="text-7xl sm:text-7xl font-bold text-black -mt-2">Services</h1>
        <div className="border-b border-grey-900 font-bold w-full mt-2"></div>
      </div>

      {/* 🔹 Recent Services Section */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-3 h-3 bg-[#ff0000] rounded-sm"></div>
          <span className="text-xl sm:text-2xl font-bold text-black">RECENT</span>
          <span className="text-xl sm:text-2xl font-bold text-[#ff0000]"> SERVICES</span>
        </div>

        <div className="mt-3 flex flex-col lg:flex-row gap-4">
        {/* 🔸 Left Wide Featured Card */}
        <div className="w-full lg:w-[75%]">
          <FeaturedServiceCard slug="dispatching-services" />
        </div>

        {/* 🔸 Right Two Service Cards */}
          <div className="md:col-span-2 grid grid-cols-1 lg:grid-cols-2 gap-4">
            <ServiceCard
              title="IFTA Reporting"
              image={service1}
              slug="ifta-reporting"
              className="h-[430px]"
              titleSize="text-xl md:text-1xl" 
            />
            <ServiceCard
              title="Truckers Accounting"
              image={service2}
              slug="trucking-accounting"
              className="h-[430px]"
              titleSize="text-xl md:text-1xl" 
            />
          </div>
        </div>
      </div>
      </div>
  );
};

export default MainServicesSection;