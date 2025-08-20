import React, { useMemo } from "react";
import { Link } from "react-router-dom";
import boxTruck from "../../assets/boxTruck.png";
import hotshot from "../../assets/hotshot.png";
import powerOnly from "../../assets/powerOnly.png";
import flatbed from "../../assets/flatbed.png";
import reefer from "../../assets/reefer.png";
import stepDeck from "../../assets/stepDeck.png";
import dryVan from "../../assets/dryVan.png";
import conestoga from "../../assets/conestoga.png";

const truckTypes = [
  { title: "Box Truck", slug: "boxtruck", image: boxTruck },
  { title: "Hotshot", slug: "hotshot", image: hotshot },
  { title: "Power Only", slug: "poweronly", image: powerOnly },
  { title: "Flatbed", slug: "flatbed", image: flatbed },
  { title: "Reefer", slug: "reefer", image: reefer },
  { title: "Step Deck", slug: "stepdeck", image: stepDeck },
  { title: "Dry Van", slug: "dryvan", image: dryVan },
  { title: "Conestoga Trailer", slug: "conestoga", image: conestoga },
];

// 🔹 Memoized Truck Card
const TruckCard = React.memo(({ truck }) => (
  <Link
    to={`/trucks/${truck.slug}`}
    className="relative h-24 w-full rounded-sm overflow-hidden group border border-gray-600"
  >
    <img
      src={truck.image}
      alt={truck.title}
      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
    />
    {/* Left half gradient overlay */}
    <div className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-black/80 to-transparent group-hover:from-[#ff0000] transition-all duration-300 z-0" />
    {/* Overall dark overlay */}
    <div className="absolute inset-0 bg-black bg-opacity-30"></div>
    <div className="relative z-10 flex items-center h-full pl-4 text-left">
      <h4 className="text-white font-bold text-lg">{truck.title}</h4>
    </div>
  </Link>
));

const TruckTypeSelector = () => {
  // 🔹 Memoize the grid render
  const truckGrid = useMemo(
    () =>
      truckTypes.map((truck, index) => <TruckCard key={index} truck={truck} />),
    []
  );

  return (
    <section className="bg-black text-white px-2 py-5 lg:px-20">
      <div className="w-full flex flex-col lg:flex-row lg:justify-between gap-12">
        {/* Left Section */}
        <div className="lg:w-[40%] lg:-ml-1">
          <h2 className="text-6xl mt-8 px-8 font-bold leading-tight">
            Choose your <br />
            <span className="text-[#ff0000]">truck type</span>
          </h2>
          <p className="mt-14 px-8 text-white">
            Your trucks will stay loaded, your routes optimized, and your
            paperwork handled — so you can focus on the lane road.
          </p>
          <Link to="/trucks">
            <button className="mt-10 px-8 ml-8 py-3 bg-[#ff0000] text-white font-semibold hover:bg-red-700 transition">
              Explore now
            </button>
          </Link>
        </div>

        {/* Right Section */}
        <div className="grid grid-cols-1 mt-10 mb-16 sm:grid-cols-2 lg:grid-cols-2 gap-2 lg:w-[60%]">
          {truckGrid}
        </div>
      </div>
    </section>
  );
};

export default React.memo(TruckTypeSelector);