import { Link } from "react-router-dom";
import { MdOutlineStar } from "react-icons/md";
import { IoMdArrowForward } from "react-icons/io";
import TruckCard from "./TruckCard";
import trucks from "./Trucks";
import { useMemo } from "react";

const MainTruckSection = () => {
  // ✅ Memoize the truck cards so they're only recalculated if `trucks` changes
  const truckCards = useMemo(
    () =>
      trucks.map((truck, index) => (
        <Link to={`/trucks/${truck.slug}`} key={index}>
          <TruckCard
            title={truck.title}
            image={truck.image}
            className="h-60"
            titleSize="text-[20px]"
          />
        </Link>
      )),
    [trucks] // since trucks is static, this runs only once
  );

  return (
    <div className="px-4 sm:px-8 lg:px-20 py-12 space-y-12">
      {/* 🔹 Breadcrumb */}
      <div className="text-lg text-black font-semibold flex items-center gap-2">
        <Link to="/" className="hover:underline">
          Home
        </Link>
        <IoMdArrowForward className="text-black" />
        <span className="text-black font-normal">Trucks</span>
      </div>

      {/* 🔹 Title Section */}
      <div>
        <MdOutlineStar className="text-[#ff0000] text-3xl ml-10 mb-0" />
        <h1 className="text-7xl sm:text-7xl font-bold text-black -mt-2">
          Trucks
        </h1>
        <div className="border-b border-grey-900 font-bold w-full mt-2"></div>
      </div>

      {/* 🔹 Truck Cards Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4">
        {truckCards}
      </div>
    </div>
  );
};

export default MainTruckSection;